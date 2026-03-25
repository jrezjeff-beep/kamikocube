import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Minus, Plus, ShieldCheck, Truck, Zap, Loader2, ArrowLeft } from "lucide-react";
import { useShopifyProduct } from "@/hooks/useShopifyProducts";
import { useCartStore } from "@/stores/cartStore";
import { toast } from "sonner";
import { Header } from "@/components/kamiko/Header";
import { Footer } from "@/components/kamiko/Footer";
import { AnnouncementBar } from "@/components/kamiko/AnnouncementBar";

export default function ProductDetail() {
  const { handle } = useParams<{ handle: string }>();
  const { data: product, isLoading } = useShopifyProduct(handle || "");
  const addItem = useCartStore(state => state.addItem);
  const cartIsLoading = useCartStore(state => state.isLoading);
  const [selectedVariantIndex, setSelectedVariantIndex] = useState(0);
  const [mainImg, setMainImg] = useState(0);
  const [qty, setQty] = useState(1);

  const navigate = (page: "home" | "product") => {
    window.location.href = page === "product" ? "/#product" : "/";
  };

  if (isLoading) {
    return (
      <div className="min-h-screen">
        <AnnouncementBar />
        <Header onNavigate={navigate} />
        <div className="section-padding kamiko-container flex items-center justify-center min-h-[400px]">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      </div>
    );
  }

  const productNode = product?.node;

  if (!productNode) {
    return (
      <div className="min-h-screen">
        <AnnouncementBar />
        <Header onNavigate={navigate} />
        <div className="section-padding kamiko-container text-center min-h-[400px] flex flex-col items-center justify-center">
          <p className="text-muted-foreground text-lg">Product not found</p>
          <Link to="/" className="mt-4 text-sm underline">Back to shop</Link>
        </div>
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
    if (checkoutUrl) window.open(checkoutUrl, '_blank');
  };

  return (
    <div className="min-h-screen">
      <AnnouncementBar />
      <Header onNavigate={navigate} />
      <main className="animate-fade-in">
        <section className="section-padding kamiko-container">
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8 transition-colors">
            <ArrowLeft size={16} />
            Back to shop
          </Link>
          <div className="grid md:grid-cols-[1.2fr_1fr] gap-10 md:gap-16">
            {/* Gallery */}
            <div>
              <div className="mb-4">
                {images[mainImg] && (
                  <img src={images[mainImg].src} alt={images[mainImg].alt} className="w-full aspect-square object-cover rounded-lg" />
                )}
              </div>
              {images.length > 1 && (
                <div className="grid grid-cols-4 gap-2 sm:gap-4">
                  {images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setMainImg(i)}
                      className={`aspect-square rounded-md overflow-hidden transition-all ${
                        mainImg === i ? "opacity-100 ring-2 ring-foreground ring-offset-2" : "opacity-60 hover:opacity-80"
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
              <h1 className="mb-2 text-3xl font-sans font-extrabold text-left">{productNode.title}</h1>
              <div className="text-2xl mb-6 tabular-nums">{currency} {price}</div>
              <p className="text-muted-foreground mb-6">{productNode.description}</p>

              {options.map((option) => (
                <div key={option.name} className="mb-6">
                  <div className="text-sm font-medium mb-3">{option.name}</div>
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
                          onClick={() => { if (matchingVariantIdx >= 0) { setSelectedVariantIndex(matchingVariantIdx); setMainImg(0); } }}
                          className={`px-4 py-2 rounded-md border text-sm transition-all ${
                            isSelected ? "border-foreground bg-foreground text-background" : "border-border hover:border-foreground"
                          }`}
                        >
                          {value}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}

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
                  <span className={`w-2 h-2 rounded-full ${selectedVariant?.availableForSale ? "bg-green-500" : "bg-red-500"}`} />
                  <span className="text-muted-foreground">{selectedVariant?.availableForSale ? "In Stock" : "Out of Stock"}</span>
                </div>
              </div>

              <button onClick={handleAddToCart} disabled={cartIsLoading || !selectedVariant?.availableForSale} className="w-full h-12 bg-primary text-primary-foreground rounded-md font-medium text-[15px] hover:opacity-90 transition-opacity mb-3 disabled:opacity-50 flex items-center justify-center">
                {cartIsLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Add to Cart"}
              </button>
              <button onClick={handleBuyNow} disabled={cartIsLoading || !selectedVariant?.availableForSale} className="w-full h-12 border border-border rounded-md font-medium text-[15px] hover:bg-secondary transition-colors mb-4 disabled:opacity-50 flex items-center justify-center">
                {cartIsLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Buy It Now"}
              </button>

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
      </main>
      <Footer onNavigate={navigate} />
    </div>
  );
}
