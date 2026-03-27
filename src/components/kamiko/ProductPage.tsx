import { useState, useEffect, useRef } from "react";
import { Minus, Plus, ShieldCheck, Truck, Zap, Loader2 } from "lucide-react";
import { ProductExtras } from "./ProductExtras";
import { useShopifyProducts } from "@/hooks/useShopifyProducts";
import { useCartStore } from "@/stores/cartStore";
import { toast } from "sonner";
import type { ShopifyProduct } from "@/lib/shopify";

export function ProductPage() {
  const { data: products, isLoading } = useShopifyProducts();
  const addItem = useCartStore(state => state.addItem);
  const cartIsLoading = useCartStore(state => state.isLoading);
  const [selectedVariantIndex, setSelectedVariantIndex] = useState(0);
  const [mainImg, setMainImg] = useState(0);
  const [qty, setQty] = useState(1);
  const [showStickyBar, setShowStickyBar] = useState(false);
  const addToCartRef = useRef<HTMLButtonElement>(null);

  // Use the first product from Shopify
  const product: ShopifyProduct | undefined = products?.[0];
  const productNode = product?.node;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setShowStickyBar(!entry.isIntersecting),
      { threshold: 0 }
    );
    if (addToCartRef.current) observer.observe(addToCartRef.current);
    return () => observer.disconnect();
  }, [productNode]);

  if (isLoading) {
    return (
      <div className="section-padding kamiko-container flex items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!productNode) {
    return (
      <div className="section-padding kamiko-container text-center min-h-[400px] flex flex-col items-center justify-center">
        <p className="text-muted-foreground text-lg">No products found</p>
        <p className="text-sm text-muted-foreground mt-2">Add products to your Shopify store to display them here.</p>
      </div>
    );
  }

  const images = productNode.images.edges.map(e => ({ src: e.node.url, alt: e.node.altText || productNode.title }));
  const variants = productNode.variants.edges.map(e => e.node);
  const selectedVariant = variants[selectedVariantIndex] || variants[0];
  const price = parseFloat(selectedVariant?.price.amount || "0").toFixed(2);
  const currency = selectedVariant?.price.currencyCode || "USD";
  const options = productNode.options || [];

  const handleAddToCart = async () => {
    if (!selectedVariant || !product) return;
    await addItem({
      product,
      variantId: selectedVariant.id,
      variantTitle: selectedVariant.title,
      price: selectedVariant.price,
      quantity: qty,
      selectedOptions: selectedVariant.selectedOptions || [],
    });
    toast.success("Added to cart", { description: `${productNode.title} × ${qty}` });
  };

  const handleBuyNow = async () => {
    if (!selectedVariant || !product) return;
    await addItem({
      product,
      variantId: selectedVariant.id,
      variantTitle: selectedVariant.title,
      price: selectedVariant.price,
      quantity: qty,
      selectedOptions: selectedVariant.selectedOptions || [],
    });
    const checkoutUrl = useCartStore.getState().getCheckoutUrl();
    if (checkoutUrl) {
      window.open(checkoutUrl, '_blank');
    }
  };

  return (
    <div className="animate-fade-in">
      <section className="py-14 md:py-24 kamiko-container">
        <div className="grid md:grid-cols-[1.15fr_1fr] gap-10 md:gap-20">
          {/* Gallery */}
          <div>
            <div className="mb-4">
              {images[mainImg] && (
                <img
                  src={images[mainImg].src}
                  alt={images[mainImg].alt}
                  className="w-full aspect-square object-cover rounded-lg transition-opacity duration-300"
                />
              )}
            </div>
            {images.length > 1 && (
              <div className="grid grid-cols-4 gap-2 sm:gap-4">
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setMainImg(i)}
                    className={`aspect-square rounded-md overflow-hidden transition-all ${
                      mainImg === i ? "opacity-100 ring-2 ring-foreground ring-offset-1 sm:ring-offset-2" : "opacity-60 hover:opacity-80"
                    }`}
                  >
                    <img src={img.src} alt={img.alt} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div>
            <h1 className="mb-3 md:text-4xl lg:text-[42px] font-sans font-extrabold text-left leading-tight text-2xl">{productNode.title}</h1>
            <div className="md:text-3xl mb-6 md:mb-8 tabular-nums text-xl">{currency} {price}</div>
            <p className="text-muted-foreground mb-6 md:mb-8 md:text-[17px] leading-relaxed text-sm">{productNode.description}</p>

            {/* Variant options */}
            {options.map((option, optIdx) => (
              <div key={option.name} className="mb-6 md:mb-8">
                <div className="text-sm md:text-base font-medium mb-3">{option.name}</div>
                <div className="flex flex-wrap gap-2">
                  {option.values.map((value) => {
                    const matchingVariantIdx = variants.findIndex(v =>
                      v.selectedOptions.some(so => so.name === option.name && so.value === value)
                    );
                    const isSelected = selectedVariant?.selectedOptions.some(
                      so => so.name === option.name && so.value === value
                    );
                    return (
                      <button
                        key={value}
                        onClick={() => {
                          if (matchingVariantIdx >= 0) {
                            setSelectedVariantIndex(matchingVariantIdx);
                            setMainImg(0);
                          }
                        }}
                        className={`px-5 py-2.5 rounded-md border text-sm md:text-base transition-all ${
                          isSelected
                            ? "border-foreground bg-foreground text-background"
                            : "border-border hover:border-foreground"
                        }`}
                      >
                        {value}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}

            {/* Green checkmark features */}
            <div className="grid grid-cols-2 gap-1.5 md:gap-3 mb-5 md:mb-6">
              {["Instant Focus", "No Distractions", "Simply Flip", "Boost Productivity"].map((label) => (
                <div key={label} className="flex items-center gap-1.5 md:gap-2">
                  <svg className="w-3.5 h-3.5 md:w-4 md:h-4 flex-shrink-0 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-xs md:text-sm font-medium">{label}</span>
                </div>
              ))}
            </div>

            {/* Quantity + In Stock */}
            <div className="flex items-center justify-between mb-5 md:mb-6">
              <div className="flex items-center border border-border rounded-md">
                <button onClick={() => setQty(Math.max(1, qty - 1))} className="w-11 h-11 md:w-12 md:h-12 flex items-center justify-center hover:bg-secondary transition-colors">
                  <Minus size={16} />
                </button>
                <span className="w-11 h-11 md:w-12 md:h-12 flex items-center justify-center text-sm md:text-base font-medium tabular-nums">{qty}</span>
                <button onClick={() => setQty(qty + 1)} className="w-11 h-11 md:w-12 md:h-12 flex items-center justify-center hover:bg-secondary transition-colors">
                  <Plus size={16} />
                </button>
              </div>
              <div className="flex items-center gap-1.5 text-sm md:text-base">
                <span className={`w-2.5 h-2.5 rounded-full ${selectedVariant?.availableForSale ? "bg-green-500" : "bg-red-500"}`} />
                <span className="text-muted-foreground">{selectedVariant?.availableForSale ? "In Stock" : "Out of Stock"}</span>
              </div>
            </div>

            <button
              ref={addToCartRef}
              onClick={handleAddToCart}
              disabled={cartIsLoading || !selectedVariant?.availableForSale}
              className="w-full h-13 md:h-14 bg-primary text-primary-foreground rounded-md font-medium text-[15px] md:text-base hover:opacity-90 transition-opacity mb-3 disabled:opacity-50 flex items-center justify-center"
            >
              {cartIsLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Add to Cart"}
            </button>
            <button
              onClick={handleBuyNow}
              disabled={cartIsLoading || !selectedVariant?.availableForSale}
              className="w-full h-13 md:h-14 border border-border rounded-md font-medium text-[15px] md:text-base hover:bg-secondary transition-colors mb-5 disabled:opacity-50 flex items-center justify-center"
            >
              {cartIsLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Buy It Now"}
            </button>


            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-4 md:gap-6 pt-8 md:pt-10 border-t border-border">
              <div className="text-center flex flex-col items-center gap-2">
                <ShieldCheck size={22} className="text-muted-foreground" />
                <div className="text-[11px] md:text-xs text-muted-foreground">Safe Payment</div>
              </div>
              <div className="text-center flex flex-col items-center gap-2">
                <Truck size={22} className="text-muted-foreground" />
                <div className="text-[11px] md:text-xs text-muted-foreground">Free Shipping</div>
              </div>
              <div className="text-center flex flex-col items-center gap-2">
                <Zap size={22} className="text-muted-foreground" />
                <div className="text-[11px] md:text-xs text-muted-foreground">Fast Delivery</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ProductExtras />

      {/* Sticky cart bar */}
      <div className={`fixed bottom-0 left-0 right-0 bg-background/95 backdrop-blur-md border-t border-border px-4 md:px-8 py-3 md:py-4 flex justify-between items-center z-[1000] transition-transform duration-300 ${showStickyBar ? 'translate-y-0' : 'translate-y-full'}`}>
        <div className="flex items-center gap-3">
          {images[0] && (
            <img src={images[0].src} alt={productNode.title} className="hidden md:block w-10 h-10 rounded-md object-cover" />
          )}
          <div>
            <div className="text-sm md:text-base font-semibold leading-tight">{productNode.title}</div>
            <div className="text-sm md:text-base font-medium text-muted-foreground">{currency} {price}</div>
          </div>
        </div>
        <button
          onClick={handleAddToCart}
          disabled={cartIsLoading || !selectedVariant?.availableForSale}
          className="bg-primary text-primary-foreground px-5 md:px-8 py-2.5 md:py-3 rounded-md font-medium text-sm md:text-base disabled:opacity-50 hover:opacity-90 transition-opacity flex items-center justify-center"
        >
          {cartIsLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Add to Cart"}
        </button>
      </div>
      {/* Bottom spacer for sticky bar */}
      <div className="h-16 md:h-20" />
    </div>
  );
}
