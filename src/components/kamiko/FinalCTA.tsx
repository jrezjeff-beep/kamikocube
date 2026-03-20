interface Props {
  onBuy: () => void;
}

export function FinalCTA({ onBuy }: Props) {
  return (
    <section className="section-padding bg-foreground text-primary-foreground text-center">
      <div className="kamiko-container">
        <h2 className="font-serif text-[40px] mb-2">Stop planning to focus. Start.</h2>
        <p className="opacity-80 mx-auto mb-8 max-w-[65ch]">Kamiko Cube. $30. Free shipping. 30-day money back gurantee.</p>
        <button
          onClick={onBuy}
          className="bg-primary-foreground text-foreground px-6 py-3 rounded-md text-[15px] font-medium hover:opacity-90 transition-opacity">
          
          Get Your Kamiko Cube
        </button>
      </div>
    </section>);

}