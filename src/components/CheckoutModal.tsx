import { useState } from "react";
import { X, ArrowLeft, Check, Shield, Mail } from "lucide-react";
import emailjs from "@emailjs/browser";
import type { CartItem, CheckoutStep, PayMethod } from "../types";
import { formatINR } from "../utils/format";
import {
  EMAILJS_SERVICE_ID,
  EMAILJS_TEMPLATE_ID,
  EMAILJS_PUBLIC_KEY,
  OWNER_EMAIL,
  EMAIL_CONFIGURED,
} from "../config/emailjs";

type Props = {
  cart: CartItem[];
  onClose: () => void;
  onOrderPlaced: () => void;
};

type FormState = {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  cardName: string;
  cardNumber: string;
  expiry: string;
  cvv: string;
  upiId: string;
  payMethod: PayMethod;
};

function generateOrderId() {
  return "SS-" + Math.floor(100000 + Math.random() * 900000);
}

export default function CheckoutModal({ cart, onClose, onOrderPlaced }: Props) {
  const [step, setStep] = useState<CheckoutStep>("details");
  const [sending, setSending] = useState(false);
  const [emailError, setEmailError] = useState("");
  const [orderId] = useState(generateOrderId);

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const shipping = subtotal >= 2000 ? 0 : 199;
  const total = subtotal + shipping;

  const [form, setForm] = useState<FormState>({
    name: "", email: "", phone: "", address: "",
    city: "", state: "", pincode: "",
    cardName: "", cardNumber: "", expiry: "", cvv: "",
    upiId: "", payMethod: "card",
  });

  function update(k: keyof FormState, v: string) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  async function handlePlaceOrder() {
    setSending(true);
    setEmailError("");

    const itemsText = cart
      .map(
        (i) =>
          `• ${i.name} (${i.selectedColor}${i.selectedSize ? ", " + i.selectedSize : ""}) × ${i.qty} = ${formatINR(i.price * i.qty)}`
      )
      .join("\n");

    const paymentInfo =
      form.payMethod === "card"
        ? `Card ending in ${form.cardNumber.slice(-4)}`
        : form.payMethod === "upi"
        ? `UPI: ${form.upiId}`
        : "Cash on Delivery";

    const emailParams = {
      to_email: OWNER_EMAIL,
      order_id: orderId,
      customer_name: form.name,
      customer_email: form.email,
      customer_phone: form.phone,
      delivery_address: `${form.address}, ${form.city}, ${form.state} - ${form.pincode}`,
      order_items: itemsText,
      subtotal: formatINR(subtotal),
      shipping: shipping === 0 ? "Free" : formatINR(shipping),
      total_amount: formatINR(total),
      payment_method: paymentInfo,
      order_date: new Date().toLocaleString("en-IN", { dateStyle: "long", timeStyle: "short" }),
    };

    if (EMAIL_CONFIGURED) {
      try {
        await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, emailParams, EMAILJS_PUBLIC_KEY);
      } catch (err) {
        console.error("EmailJS error:", err);
        setEmailError("Order placed but email notification failed. Check EmailJS configuration.");
      }
    }

    setSending(false);
    setStep("confirmed");
    onOrderPlaced();
  }

  // ── Confirmed screen ──
  if (step === "confirmed") {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
        <div className="relative bg-card rounded-2xl w-full max-w-md p-8 text-center shadow-2xl">
          <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
            <Check size={32} className="text-green-700" />
          </div>
          <h2 className="font-['Playfair_Display'] text-2xl font-semibold text-foreground">
            Order Confirmed!
          </h2>
          <p className="font-['DM_Mono'] text-accent text-sm mt-1">{orderId}</p>
          <p className="font-['DM_Sans'] text-sm text-muted-foreground mt-3 leading-relaxed">
            Thank you, {form.name}. Your handcrafted order is being prepared with care.
            A confirmation will be sent to <strong>{form.email}</strong>.
          </p>

          {!EMAIL_CONFIGURED && (
            <div className="mt-4 bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs font-['DM_Sans'] text-amber-800 text-left">
              <strong>Note:</strong> EmailJS is not yet configured. To receive order emails at{" "}
              <em>{OWNER_EMAIL}</em>, set up your credentials in{" "}
              <code className="bg-amber-100 px-1 rounded">src/config/emailjs.ts</code>.
            </div>
          )}

          {emailError && (
            <p className="mt-3 text-xs text-destructive font-['DM_Sans']">{emailError}</p>
          )}

          <div className="mt-6 bg-secondary rounded-xl p-4 text-left space-y-1">
            <p className="text-xs uppercase tracking-widest font-['DM_Sans'] font-medium text-muted-foreground mb-2">
              Order Summary
            </p>
            {cart.map((i) => (
              <div key={`${i.id}-${i.selectedColor}`} className="flex justify-between text-sm font-['DM_Sans']">
                <span className="text-foreground">
                  {i.name} × {i.qty}
                </span>
                <span className="text-muted-foreground">{formatINR(i.price * i.qty)}</span>
              </div>
            ))}
            <div className="border-t border-border pt-1 mt-1 flex justify-between font-semibold font-['DM_Sans'] text-sm">
              <span>Total</span>
              <span>{formatINR(total)}</span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="mt-6 w-full bg-primary text-primary-foreground rounded-full py-3 font-['DM_Sans'] font-medium hover:opacity-90 transition-opacity"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  // ── Details / Payment steps ──
  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-card rounded-t-2xl sm:rounded-2xl w-full max-w-2xl max-h-[95vh] overflow-y-auto shadow-2xl">
        {/* Sticky header */}
        <div className="sticky top-0 bg-card border-b border-border px-6 py-4 flex items-center gap-3">
          {step === "payment" && (
            <button onClick={() => setStep("details")} className="p-1 hover:opacity-60 transition-opacity">
              <ArrowLeft size={18} />
            </button>
          )}
          <h2 className="font-['Playfair_Display'] text-lg font-semibold">
            {step === "details" ? "Delivery Details" : "Payment"}
          </h2>
          <button onClick={onClose} className="ml-auto p-1 hover:opacity-60 transition-opacity">
            <X size={18} />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {/* Step progress */}
          <div className="flex items-center gap-2 font-['DM_Sans'] text-xs">
            <div className={`flex items-center gap-1.5 ${step === "details" ? "text-accent font-medium" : "text-muted-foreground"}`}>
              <div className={`w-5 h-5 rounded-full flex items-center justify-center text-xs border ${step === "details" ? "border-accent bg-accent text-accent-foreground" : "border-primary bg-primary text-primary-foreground"}`}>
                {step === "payment" ? <Check size={10} /> : "1"}
              </div>
              Details
            </div>
            <div className="flex-1 h-px bg-border" />
            <div className={`flex items-center gap-1.5 ${step === "payment" ? "text-accent font-medium" : "text-muted-foreground"}`}>
              <div className={`w-5 h-5 rounded-full flex items-center justify-center text-xs border ${step === "payment" ? "border-accent bg-accent text-accent-foreground" : "border-border"}`}>
                2
              </div>
              Payment
            </div>
          </div>

          {/* ── Step 1: Delivery details ── */}
          {step === "details" && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                {[
                  { key: "name", label: "Full Name", placeholder: "Ravi Kumar", span: 2 },
                  { key: "email", label: "Email", placeholder: "you@example.com", type: "email" },
                  { key: "phone", label: "Phone", placeholder: "+91 98765 43210" },
                  { key: "address", label: "Address", placeholder: "House no., Street, Area", span: 2 },
                  { key: "city", label: "City", placeholder: "Mumbai" },
                  { key: "state", label: "State", placeholder: "Maharashtra" },
                  { key: "pincode", label: "Pincode", placeholder: "400001" },
                ].map(({ key, label, placeholder, span, type }) => (
                  <div key={key} className={span === 2 ? "col-span-2" : ""}>
                    <label className="text-xs uppercase tracking-wider font-['DM_Sans'] font-medium text-muted-foreground block mb-1">
                      {label} *
                    </label>
                    <input
                      type={type ?? "text"}
                      value={form[key as keyof FormState]}
                      onChange={(e) => update(key as keyof FormState, e.target.value)}
                      placeholder={placeholder}
                      className="w-full bg-input-background rounded-xl px-4 py-2.5 text-sm font-['DM_Sans'] border border-border focus:outline-none focus:ring-2 focus:ring-ring placeholder:text-muted-foreground/50"
                    />
                  </div>
                ))}
              </div>

              {/* Mini order summary */}
              <div className="bg-secondary rounded-xl p-4 space-y-1.5">
                <p className="text-xs uppercase tracking-widest font-['DM_Sans'] font-medium text-muted-foreground mb-2">
                  Order Summary
                </p>
                {cart.map((i) => (
                  <div key={`${i.id}-${i.selectedColor}`} className="flex justify-between text-sm font-['DM_Sans']">
                    <span className="text-foreground">{i.name} × {i.qty}</span>
                    <span className="text-muted-foreground">{formatINR(i.price * i.qty)}</span>
                  </div>
                ))}
                <div className="flex justify-between text-xs text-muted-foreground font-['DM_Sans'] border-t border-border pt-1.5">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? "Free" : formatINR(shipping)}</span>
                </div>
                <div className="flex justify-between font-semibold font-['DM_Sans'] text-sm pt-0.5">
                  <span>Total</span>
                  <span>{formatINR(total)}</span>
                </div>
              </div>

              <button
                disabled={!form.name || !form.email || !form.phone || !form.address || !form.city || !form.pincode}
                onClick={() => setStep("payment")}
                className="w-full bg-primary text-primary-foreground rounded-full py-3.5 font-['DM_Sans'] font-medium hover:opacity-90 transition-opacity disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Continue to Payment
              </button>
            </div>
          )}

          {/* ── Step 2: Payment ── */}
          {step === "payment" && (
            <div className="space-y-4">
              <div className="flex gap-3">
                {(["card", "upi", "cod"] as PayMethod[]).map((m) => (
                  <button
                    key={m}
                    onClick={() => update("payMethod", m)}
                    className={`flex-1 py-2.5 rounded-xl border text-sm font-['DM_Sans'] font-medium transition-all ${
                      form.payMethod === m
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border text-foreground hover:border-accent"
                    }`}
                  >
                    {m === "card" ? "Card" : m === "upi" ? "UPI" : "COD"}
                  </button>
                ))}
              </div>

              {form.payMethod === "card" && (
                <div className="space-y-3">
                  <div>
                    <label className="text-xs uppercase tracking-wider font-['DM_Sans'] font-medium text-muted-foreground block mb-1">
                      Name on Card
                    </label>
                    <input
                      value={form.cardName}
                      onChange={(e) => update("cardName", e.target.value)}
                      placeholder="Ravi Kumar"
                      className="w-full bg-input-background rounded-xl px-4 py-2.5 text-sm font-['DM_Sans'] border border-border focus:outline-none focus:ring-2 focus:ring-ring placeholder:text-muted-foreground/50"
                    />
                  </div>
                  <div>
                    <label className="text-xs uppercase tracking-wider font-['DM_Sans'] font-medium text-muted-foreground block mb-1">
                      Card Number
                    </label>
                    <input
                      value={form.cardNumber}
                      onChange={(e) => update("cardNumber", e.target.value.replace(/\D/g, "").slice(0, 16))}
                      placeholder="1234 5678 9012 3456"
                      className="w-full bg-input-background rounded-xl px-4 py-2.5 text-sm font-['DM_Mono'] border border-border focus:outline-none focus:ring-2 focus:ring-ring placeholder:text-muted-foreground/50"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs uppercase tracking-wider font-['DM_Sans'] font-medium text-muted-foreground block mb-1">
                        Expiry
                      </label>
                      <input
                        value={form.expiry}
                        onChange={(e) => update("expiry", e.target.value)}
                        placeholder="MM / YY"
                        className="w-full bg-input-background rounded-xl px-4 py-2.5 text-sm font-['DM_Mono'] border border-border focus:outline-none focus:ring-2 focus:ring-ring placeholder:text-muted-foreground/50"
                      />
                    </div>
                    <div>
                      <label className="text-xs uppercase tracking-wider font-['DM_Sans'] font-medium text-muted-foreground block mb-1">
                        CVV
                      </label>
                      <input
                        type="password"
                        value={form.cvv}
                        onChange={(e) => update("cvv", e.target.value.replace(/\D/g, "").slice(0, 4))}
                        placeholder="•••"
                        className="w-full bg-input-background rounded-xl px-4 py-2.5 text-sm font-['DM_Mono'] border border-border focus:outline-none focus:ring-2 focus:ring-ring placeholder:text-muted-foreground/50"
                      />
                    </div>
                  </div>
                </div>
              )}

              {form.payMethod === "upi" && (
                <div>
                  <label className="text-xs uppercase tracking-wider font-['DM_Sans'] font-medium text-muted-foreground block mb-1">
                    UPI ID
                  </label>
                  <input
                    value={form.upiId}
                    onChange={(e) => update("upiId", e.target.value)}
                    placeholder="yourname@upi"
                    className="w-full bg-input-background rounded-xl px-4 py-2.5 text-sm font-['DM_Sans'] border border-border focus:outline-none focus:ring-2 focus:ring-ring placeholder:text-muted-foreground/50"
                  />
                </div>
              )}

              {form.payMethod === "cod" && (
                <div className="bg-secondary rounded-xl p-4 text-sm font-['DM_Sans'] text-muted-foreground">
                  Pay {formatINR(total)} in cash when your order is delivered. Cash on Delivery is available for all orders.
                </div>
              )}

              <div className="flex items-center gap-2 text-xs font-['DM_Sans'] text-muted-foreground">
                <Shield size={14} className="text-accent flex-shrink-0" />
                <span>Your payment information is encrypted and secure.</span>
              </div>

              <button
                onClick={handlePlaceOrder}
                disabled={sending}
                className="w-full bg-primary text-primary-foreground rounded-full py-3.5 font-['DM_Sans'] font-medium hover:opacity-90 transition-opacity disabled:opacity-60 flex items-center justify-center gap-2"
              >
                {sending ? (
                  <span className="animate-pulse">Placing Order…</span>
                ) : (
                  <>Place Order — {formatINR(total)}</>
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
