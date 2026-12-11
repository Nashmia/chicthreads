const INFO = [
  { title: "Made to last", text: "Dense fabrics and reinforced seams. Worn daily, not once." },
  { title: "8 pieces", text: "Cotton, denim, nylon, fleece, jersey and piqué. Nothing extra." },
  { title: "Free shipping", text: "On every order over [AMOUNT], delivered in [X] days." },
  { title: "30-day returns", text: "Doesn't fit right? Send it back free within 30 days." },
];

export default function InfoRow() {
  return (
    <div id="about" className="mt-14 grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] border-t-2 border-l-2 border-ink">
      {INFO.map((item, i) => (
        <div key={item.title} className="flex flex-col gap-2.5 border-r-2 border-b-2 border-ink px-6 py-[22px]">
          <span className="font-mono text-xs font-bold text-rust">({String(i + 1).padStart(2, "0")})</span>
          <span className="font-display text-[28px] uppercase leading-none">{item.title}</span>
          <span className="text-[15px] leading-[1.45] text-body">{item.text}</span>
        </div>
      ))}
    </div>
  );
}
