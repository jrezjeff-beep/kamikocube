import { useState } from "react";
import { Minus, Plus, ShieldCheck, Truck, Zap } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";
import { FAQSection } from "./FAQSection";
import { ProductExtras } from "./ProductExtras";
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

            {/* Payment badges */}
            <div className="flex items-center justify-center gap-[6px] mb-8">
              {/* Visa */}
              <div className="h-[38px] w-[60px] rounded-[4px] border border-border bg-white flex items-center justify-center">
                <svg width="32" height="11" viewBox="0 0 32 11" fill="none"><path d="M13.2 0.5L11 10.5H13.5L15.7 0.5H13.2Z" fill="#1A1F71"/><path d="M23.5 0.7C23 0.5 22.2 0.3 21.2 0.3C18.7 0.3 16.9 1.6 16.9 3.4C16.9 4.8 18.2 5.5 19.2 5.9C20.2 6.3 20.5 6.6 20.5 7C20.5 7.6 19.8 7.9 19.1 7.9C18.1 7.9 17.6 7.8 16.8 7.4L16.5 7.3L16.1 9.5C16.7 9.8 17.8 10 19 10C21.7 10 23.4 8.7 23.4 6.8C23.4 5.7 22.7 4.9 21.2 4.2C20.3 3.8 19.7 3.5 19.7 3C19.7 2.6 20.2 2.2 21.1 2.2C21.9 2.2 22.5 2.3 23 2.6L23.3 2.7L23.5 0.7Z" fill="#1A1F71"/><path d="M26.5 0.5C25.9 0.5 25.5 0.7 25.2 1.3L21.5 10.5H24.2L24.7 9H28L28.3 10.5H30.7L28.6 0.5H26.5ZM25.5 7.1L26.7 3.6L27.4 7.1H25.5Z" fill="#1A1F71"/><path d="M10.5 0.5L8 7.2L7.7 5.8L6.8 1.4C6.6 0.8 6.1 0.5 5.5 0.5H1.5L1.5 0.7C2.5 1 3.5 1.4 4.3 1.9L6.6 10.5H9.3L13.2 0.5H10.5Z" fill="#1A1F71"/></svg>
              </div>
              {/* Mastercard */}
              <div className="h-[38px] w-[60px] rounded-[4px] border border-border bg-white flex items-center justify-center">
                <svg width="26" height="16" viewBox="0 0 26 16" fill="none"><circle cx="9" cy="8" r="7.5" fill="#EB001B"/><circle cx="17" cy="8" r="7.5" fill="#F79E1B"/><path d="M13 2.4C14.5 3.6 15.5 5.2 15.5 8C15.5 10.8 14.5 12.4 13 13.6C11.5 12.4 10.5 10.8 10.5 8C10.5 5.2 11.5 3.6 13 2.4Z" fill="#FF5F00"/></svg>
              </div>
              {/* Amex */}
              <div className="h-[38px] w-[60px] rounded-[4px] border border-border bg-[#006FCF] flex items-center justify-center">
                <span className="text-white text-[9px] font-bold leading-tight tracking-tight">AMEX</span>
              </div>
              {/* PayPal */}
              <div className="h-[38px] w-[60px] rounded-[4px] border border-border bg-white flex items-center justify-center">
                <svg width="20" height="22" viewBox="0 0 20 22" fill="none"><path d="M16.5 4.5C16.5 2 14.5 0.5 11.5 0.5H5L2 18.5H6L7 12.5H9.5C13 12.5 16 10.5 16.5 6.5V4.5Z" fill="#003087"/><path d="M18.5 6.5C18.5 4 16.5 2.5 13.5 2.5H7L4 20.5H8L9 14.5H11.5C15 14.5 18 12.5 18.5 8.5V6.5Z" fill="#009CDE"/></svg>
              </div>
              {/* Apple Pay */}
              <div className="h-[38px] w-[60px] rounded-[4px] border border-border bg-black flex items-center justify-center">
                <svg width="30" height="13" viewBox="0 0 30 13" fill="none"><path d="M5.2 1.5C4.9 1.9 4.4 2.2 3.9 2.2C3.8 1.7 4.1 1.2 4.3 0.9C4.6 0.5 5.1 0.2 5.6 0.2C5.6 0.7 5.4 1.2 5.2 1.5ZM5.6 2.4C4.9 2.4 4.3 2.8 3.9 2.8C3.5 2.8 3 2.4 2.4 2.4C1.5 2.5 0.7 3 0.3 3.8C-0.6 5.5 0.1 8 1 9.3C1.4 10 1.9 10.7 2.6 10.7C3.2 10.7 3.4 10.3 4.1 10.3C4.8 10.3 5 10.7 5.6 10.7C6.3 10.7 6.7 10 7.2 9.3C7.5 8.8 7.7 8.3 7.7 8.3C7.7 8.3 6.5 7.8 6.5 6.4C6.5 5.2 7.4 4.7 7.5 4.6C6.9 3.7 6 3.6 5.7 3.5L5.6 2.4Z" fill="white"/><path d="M10.5 1C12.1 1 13.2 2.1 13.2 3.7C13.2 5.4 12 6.5 10.4 6.5H8.8L8.1 9.2H6.8L8.2 1H10.5ZM8.9 5.5H10.2C11.3 5.5 11.9 4.9 11.9 3.8C11.9 3 11.4 2.4 10.4 2.4H9.3L8.9 5.5Z" fill="white"/><path d="M14.5 7.1C14.5 5.7 15.5 4.7 17 4.7C17.6 4.7 18.1 4.9 18.4 5.2L18.6 4.8H19.7L19.1 9C19 9.5 18.9 9.6 18.9 9.6C18.9 9.6 18.2 10.3 17 10.3C15.8 10.3 15 9.6 15 8.6C15 7.4 16.1 6.8 17.7 6.8H18.5C18.6 6.4 18.5 5.8 17.5 5.8C16.8 5.8 16.2 6.1 15.9 6.3L15.4 5.5C15.4 5.5 14.5 6 14.5 7.1ZM17.8 7.7C16.8 7.7 16.2 8 16.2 8.5C16.2 9 16.6 9.3 17.2 9.3C17.9 9.3 18.4 8.9 18.5 8.2L18.6 7.7H17.8Z" fill="white"/><path d="M20.5 10.2L22.5 4.8H23.8L23.4 5.6C23.8 5 24.4 4.7 25 4.7C25.6 4.7 26.2 5 26.4 5.6C26.9 5 27.5 4.7 28.2 4.7C29.2 4.7 29.8 5.4 29.5 6.5L28.7 9.2H27.4L28.1 6.6C28.3 6 28 5.7 27.5 5.7C27 5.7 26.5 6.1 26.3 6.6L25.6 9.2H24.3L25 6.6C25.2 6 24.9 5.7 24.4 5.7C23.9 5.7 23.4 6.1 23.2 6.6L22.5 9.2L21.9 10.2H20.5Z" fill="white"/></svg>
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

      {/* Product extras: box contents, specs, CTA, FAQ, mini footer */}
      <ProductExtras />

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