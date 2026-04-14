import { useState } from "react";
import { ShieldCheck, Truck, Zap, Loader2 } from "lucide-react";
import { ProductExtras } from "./ProductExtras";
import { buyNowDirectCheckout } from "@/lib/shopify";
import { useShopifyProducts } from "@/hooks/useShopifyProducts";
import type { ShopifyProduct } from "@/lib/shopify";

export function ProductPage() {
  const { data: products, isLoading } = useShopifyProducts();
  const [selectedVariantIndex, setSelectedVariantIndex] = useState(0);
  const [mainImg, setMainImg] = useState(0);
  const [addingToCart, setAddingToCart] = useState(false);

  const product: ShopifyProduct | undefined = products?.[0];
  const productNode = product?.node;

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
            {options.map((option) => (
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

            {/* Add to Cart */}
            <button
              onClick={async () => {
                if (!selectedVariant) return;
                setAddingToCart(true);
                try {
                  await buyNowDirectCheckout(selectedVariant.id, 1);
                } finally {
                  setAddingToCart(false);
                }
              }}
              disabled={addingToCart}
              className="w-full h-12 bg-foreground text-background rounded-xl font-medium text-[15px] hover:opacity-90 transition-opacity mb-5 md:mb-6 disabled:opacity-50 flex items-center justify-center"
            >
              {addingToCart ? <Loader2 className="h-4 w-4 animate-spin" /> : "Add to Cart"}
            </button>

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
    </div>
  );
}
