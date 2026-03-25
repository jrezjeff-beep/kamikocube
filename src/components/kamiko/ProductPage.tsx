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
            <div className="text-2xl mb-6 tabular-nums">$30</div>
            <p className="text-muted-foreground mb-4">
              A physical 25-minute timer that sits on your desk and helps you start working. No app, no Bluetooth, no distractions.
            </p>
            <div className="grid grid-cols-2 gap-2 mb-6 text-sm">
              {["Instant Focus", "No Distractions", "Simply Flip", "Boost Productivity"].map((item) =>
              <div key={item} className="flex items-center gap-2">
                  <span className="text-green-700 font-bold">✓</span>
                  <span>{item}</span>
                </div>
              )}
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

            {/* Payment badges – Shopify-style */}
            <div className="flex items-center justify-center gap-1.5 mb-8">
              {/* Visa */}
              <div className="h-[24px] w-[38px] rounded-[3px] border border-border bg-background flex items-center justify-center">
                <svg width="28" height="10" viewBox="0 0 28 10" fill="none"><path d="M11.2 0.5L9.3 9.5H7.4L9.3 0.5H11.2ZM19.5 6.3L20.5 3.4L21.1 6.3H19.5ZM21.7 9.5H23.5L21.9 0.5H20.3C19.9 0.5 19.6 0.7 19.4 1.1L16.5 9.5H18.5L18.9 8.3H21.3L21.7 9.5ZM17.2 6.5C17.2 3.9 13.6 3.8 13.6 2.6C13.6 2.2 14 1.8 14.9 1.7C15.3 1.6 16.3 1.6 17.4 2.1L17.8 0.8C17.2 0.6 16.4 0.4 15.5 0.4C13.6 0.4 12.3 1.4 12.3 2.8C12.3 3.9 13.3 4.4 14 4.8C14.8 5.2 15 5.4 15 5.7C15 6.2 14.4 6.4 13.8 6.4C12.7 6.4 12 6.2 11.5 5.9L11.1 7.3C11.6 7.5 12.5 7.7 13.5 7.7C15.5 7.7 16.8 6.7 17.2 6.5ZM7 0.5L4 9.5H1.9L0.5 2C0.4 1.6 0.3 1.4 0 1.2C-0.5 0.9 0 1 0 1L0.4 0.5H3.8C4.2 0.5 4.6 0.8 4.7 1.3L5.5 5.7L7 0.5Z" fill="#1A1F71"/></svg>
              </div>
              {/* Mastercard */}
              <div className="h-[24px] w-[38px] rounded-[3px] border border-border bg-background flex items-center justify-center">
                <svg width="24" height="15" viewBox="0 0 24 15" fill="none"><circle cx="8.5" cy="7.5" r="6.5" fill="#EB001B" opacity="0.85"/><circle cx="15.5" cy="7.5" r="6.5" fill="#F79E1B" opacity="0.85"/><path d="M12 2.4C13.3 3.5 14.1 5.4 14.1 7.5C14.1 9.6 13.3 11.5 12 12.6C10.7 11.5 9.9 9.6 9.9 7.5C9.9 5.4 10.7 3.5 12 2.4Z" fill="#FF5F00" opacity="0.85"/></svg>
              </div>
              {/* Amex */}
              <div className="h-[24px] w-[38px] rounded-[3px] border border-border bg-[#016FD0] flex items-center justify-center">
                <span className="text-[7px] font-extrabold text-white tracking-tight leading-none">AMEX</span>
              </div>
              {/* PayPal */}
              <div className="h-[24px] w-[38px] rounded-[3px] border border-border bg-background flex items-center justify-center">
                <svg width="20" height="12" viewBox="0 0 20 12" fill="none"><path d="M7.4 11.5H5.8L6.6 6.5H8.2L7.4 11.5Z" fill="#253B80"/><path d="M13.8 6.6C13.5 6.5 13 6.4 12.4 6.4C10.8 6.4 9.7 7.2 9.7 8.3C9.7 9.1 10.4 9.5 10.9 9.8C11.5 10 11.7 10.2 11.7 10.4C11.7 10.7 11.3 10.9 10.9 10.9C10.4 10.9 10 10.8 9.6 10.6L9.4 10.5L9.2 11.7C9.6 11.9 10.2 12 10.9 12C12.6 12 13.6 11.2 13.6 10.1C13.6 9.2 13 8.7 12 8.3C11.5 8 11.3 7.9 11.3 7.7C11.3 7.5 11.5 7.3 12 7.3C12.5 7.3 12.8 7.4 13.1 7.5L13.3 7.6L13.8 6.6Z" fill="#253B80"/><path d="M16.1 6.5H14.9C14.5 6.5 14.3 6.6 14.1 7L12 11.5H13.7L14 10.6H16.1L16.2 11.5H17.7L16.1 6.5ZM14.5 9.4L15.2 7.5L15.6 9.4H14.5Z" fill="#253B80"/><path d="M5.2 6.5L3.6 9.8L3.4 8.8C3.1 7.8 2.1 6.8 1 6.3L2.5 11.5H4.2L7 6.5H5.2Z" fill="#253B80"/><path d="M2.7 6.5H0L0 6.6C2 7.1 3.3 8.3 3.7 9.6L3.3 7C3.2 6.6 2.9 6.5 2.7 6.5Z" fill="#179BD7"/></svg>
              </div>
              {/* Apple Pay */}
              <div className="h-[24px] w-[38px] rounded-[3px] border border-border bg-foreground flex items-center justify-center">
                <span className="text-[7px] font-semibold text-primary-foreground tracking-tight leading-none">Pay</span>
              </div>
            </div>

            {/* Benefits list */}


            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-border">
              <div className="text-center flex flex-col items-center gap-2">
                <ShieldCheck size={20} className="text-muted-foreground" />
                <div className="text-[11px] text-muted-foreground">Safe Payment</div>
              </div>
              <div className="text-center flex flex-col items-center gap-2">
                <Truck size={20} className="text-muted-foreground" />
                <div className="text-[11px] text-muted-foreground">Free Shipping</div>
              </div>
              <div className="text-center flex flex-col items-center gap-2">
                <Zap size={20} className="text-muted-foreground" />
                <div className="text-[11px] text-muted-foreground">Fast Delivery</div>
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