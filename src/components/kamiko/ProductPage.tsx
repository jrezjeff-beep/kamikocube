import { useState } from "react";
import { Minus, Plus, ShieldCheck, Truck, Zap } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";
import { FAQSection } from "./FAQSection";
import heroImg from "@/assets/kamiko-hero.jpg";
import deskImg from "@/assets/kamiko-cube-desk.jpg";
import sideImg from "@/assets/kamiko-side.jpg";
import ledImg from "@/assets/kamiko-led.jpg";
import blackImg from "@/assets/kamiko-product-black.jpg";

const gallery = [
{ src: deskImg, alt: "Kamiko Cube on desk" },
{ src: sideImg, alt: "Side view" },
{ src: ledImg, alt: "LED detail" },
{ src: heroImg, alt: "Lifestyle shot" }];


const productFAQ = [
{ q: "What's in the box?", a: "Kamiko Cube, USB-C charging cable, quick-start card." },
{ q: "How long does the battery last?", a: "Approximately 3 weeks with daily use." },
{ q: "Does it work without Wi-Fi or Bluetooth?", a: "Yes. It requires no connection of any kind." },
{ q: "What if I don't like it?", a: "30-day returns, no questions asked. Email hello@kamikocube.com." }];


const reviews = [
{ name: "Alex M.", text: "The physical act of flipping it over has become my strongest focus trigger. I don't even think about it anymore." },
{ name: "Jordan T.", text: "Finally, a gadget that doesn't want my data or my attention. It just does one thing perfectly." },
{ name: "Priya S.", text: "I bought it for the aesthetic, but I kept it for the productivity. It's built like a piece of high-end audio gear." }];


export function ProductPage() {
  const [mainImg, setMainImg] = useState(0);
  const [color, setColor] = useState<"black" | "white">("black");
  const [qty, setQty] = useState(1);
  const revealReviews = useReveal();
  const revealBundle = useReveal();

  const currentGallery = color === "black" ?
  [{ src: blackImg, alt: "Matte Black Kamiko Cube" }, ...gallery.slice(1)] :
  gallery;

  return (
    <div className="animate-fade-in">
      {/* Product detail */}
      <section className="section-padding kamiko-container">
        <div className="grid md:grid-cols-[1.2fr_1fr] gap-10 md:gap-16">
          {/* Gallery */}
          <div>
            <div className="mb-4">
              <img
                src={currentGallery[mainImg]?.src}
                alt={currentGallery[mainImg]?.alt}
                className="w-full aspect-square object-cover rounded-lg transition-opacity duration-300" />
              
            </div>
            <div className="grid grid-cols-4 gap-2 sm:gap-4">
              {currentGallery.map((img, i) =>
              <button
                key={i}
                onClick={() => setMainImg(i)}
                className={`aspect-square rounded-md overflow-hidden transition-all ${
                mainImg === i ? "opacity-100 ring-2 ring-foreground ring-offset-1 sm:ring-offset-2" : "opacity-60 hover:opacity-80"}`
                }>
                
                  <img src={img.src} alt={img.alt} className="w-full h-full object-cover" />
                </button>
              )}
            </div>
          </div>

          {/* Info */}
          <div>
            <h1 className="mb-2 text-3xl font-sans font-extrabold text-left">Kamiko Cube  Focus Timer    </h1>
            <div className="text-2xl mb-6 tabular-nums">$49</div>
            <p className="text-muted-foreground mb-4">
              A physical 25-minute timer that sits on your desk and helps you start working. No app, no Bluetooth, no distractions.
            </p>
            <div className="grid grid-cols-2 gap-2 mb-6 text-sm">
              {["Instant Focus", "No Distractions", "Simply Flip", "Boost Productivity"].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <span className="text-green-700 font-bold">✓</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {/* Color selector */}
            <div className="text-sm font-medium mb-3">Color</div>
            <div className="flex gap-3 mb-8">
              <button
                onClick={() => {setColor("black");setMainImg(0);}}
                className={`w-8 h-8 rounded-md border border-border bg-foreground relative ${
                color === "black" ? "ring-1 ring-foreground ring-offset-2" : ""}`
                }
                title="Matte Black"
                aria-label="Matte Black" />
              
              <button
                onClick={() => {setColor("white");setMainImg(0);}}
                className={`w-8 h-8 rounded-md border border-border bg-secondary relative ${
                color === "white" ? "ring-1 ring-foreground ring-offset-2" : ""}`
                }
                title="Stone White"
                aria-label="Stone White" />
              
            </div>

            {/* Quantity + In Stock */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center border border-border rounded-md">
                <button onClick={() => setQty(Math.max(1, qty - 1))} className="w-10 h-10 flex items-center justify-center hover:bg-secondary transition-colors">
                  <Minus size={14} />
                </button>
                <span className="w-10 h-10 flex items-center justify-center text-sm font-medium tabular-nums">{qty}</span>
                <button onClick={() => setQty(qty + 1)} className="w-10 h-10 flex items-center justify-center hover:bg-secondary transition-colors">
                  <Plus size={14} />
                </button>
              </div>
              <div className="flex items-center gap-1.5 text-sm">
                <span className="w-2 h-2 rounded-full bg-green-500" />
                <span className="text-muted-foreground">In Stock</span>
              </div>
            </div>

            <button className="w-full h-12 bg-primary text-primary-foreground rounded-md font-medium text-[15px] hover:opacity-90 transition-opacity mb-3">
              Add to Cart
            </button>
            <button className="w-full h-12 border border-border rounded-md font-medium text-[15px] hover:bg-secondary transition-colors mb-4">
              Buy It Now
            </button>

            {/* Payment badges */}
            <div className="flex items-center justify-center gap-3 mb-8">
              {[
                { name: "Visa", type: "visa" },
                { name: "Mastercard", type: "mastercard" },
                { name: "Amex", type: "amex" },
                { name: "Shop Pay", type: "shop" },
                { name: "PayPal", type: "text" },
                { name: "Apple Pay", type: "text" },
              ].map((badge) => (
                <div key={badge.name} className="w-10 h-7 rounded border border-border bg-background flex items-center justify-center" title={badge.name}>
                  {badge.type === "mastercard" ? (
                    <svg width="20" height="14" viewBox="0 0 20 14">
                      <circle cx="7" cy="7" r="5" fill="#EB001B" opacity="0.8" />
                      <circle cx="13" cy="7" r="5" fill="#F79E1B" opacity="0.8" />
                    </svg>
                  ) : badge.type === "visa" ? (
                    <svg width="30" height="14" viewBox="0 0 60 32">
                      <rect width="60" height="32" rx="4" fill="#FFFFFF" />
                      <rect width="60" height="5" rx="0" fill="#1A1F71" y="0" />
                      <rect width="60" height="5" rx="0" fill="#F7B600" y="27" />
                      <text x="30" y="21" textAnchor="middle" fill="#1A1F71" fontSize="16" fontWeight="bold" fontStyle="italic" fontFamily="sans-serif">VISA</text>
                    </svg>
                  ) : badge.type === "amex" ? (
                    <svg width="24" height="14" viewBox="0 0 48 32">
                      <rect width="48" height="32" rx="4" fill="#2E77BC" />
                      <text x="24" y="21" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="bold" fontFamily="sans-serif">AMEX</text>
                    </svg>
                  ) : badge.type === "shop" ? (
                    <svg width="24" height="14" viewBox="0 0 48 32">
                      <rect width="48" height="32" rx="4" fill="#5A31F4" />
                      <text x="24" y="20" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="bold" fontFamily="sans-serif">Shop</text>
                    </svg>
                  ) : (
                    <span className="text-[7px] font-bold text-muted-foreground">{badge.name}</span>
                  )}
                </div>
              ))}
            </div>

            {/* Benefits list */}
            <ul className="space-y-2 text-sm mb-8">
              {["Motion-activated start"].map((b) =>
              <li key={b} className="flex items-center gap-2">
                  <span className="font-bold">✓</span> {b}
                </li>
              )}
            </ul>


            {/* Trust rows */}
            <div className="grid grid-cols-3 gap-3 pt-6 border-t border-border text-center">
              <div className="flex flex-col items-center gap-1.5">
                <ShieldCheck size={18} className="text-muted-foreground" />
                <span className="text-[11px] text-muted-foreground">Safe Payment</span>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <Truck size={18} className="text-muted-foreground" />
                <span className="text-[11px] text-muted-foreground">Free Shipping</span>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <Zap size={18} className="text-muted-foreground" />
                <span className="text-[11px] text-muted-foreground">Fast Delivery</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section ref={revealReviews} className="section-padding kamiko-container reveal">
        <h2 className="font-serif text-[32px] mb-8">What people are saying.</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((r) =>
          <div key={r.name} className="bg-surface p-8 rounded-lg shadow-kamiko">
              <div className="mb-3" style={{ color: "hsl(45, 93%, 47%)" }}>★★★★★</div>
              <p className="italic mb-3">"{r.text}"</p>
              <div className="text-[13px] font-semibold">{r.name}</div>
            </div>
          )}
        </div>
      </section>

      {/* Bundle */}
      <section ref={revealBundle} className="section-padding kamiko-container reveal">
        
        <div className="grid md:grid-cols-3 gap-6">
          {[{ name: "Kamiko Notebook", price: "$24" }, { name: "Kamiko Desk Mat", price: "$39" }].map((p) =>
          <div key={p.name} className="bg-surface p-8 rounded-lg shadow-kamiko text-center">
              <div className="aspect-square bg-placeholder rounded-lg mb-4 flex items-center justify-center text-sm text-muted-foreground">
                {p.name}
              </div>
              <h3 className="font-sans font-medium text-lg">{p.name}</h3>
              <div className="mb-4">{p.price}</div>
              <button className="w-full h-12 border border-border rounded-md font-medium text-[15px] hover:bg-secondary transition-colors">
                Add to Cart
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Product FAQ */}
      <FAQSection items={productFAQ} title="Questions about the product." />

      {/* Mobile sticky CTA */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-surface border-t border-border p-4 flex justify-between items-center z-[1000]">
        <div className="font-semibold">​$30</div>
        <button className="bg-primary text-primary-foreground px-6 py-3 rounded-md font-medium text-sm">
          Add to Cart
        </button>
      </div>
    </div>);

}