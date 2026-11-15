const icons: Record<string, string> = {
  train: "M10 4h12a4 4 0 0 1 4 4v12a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4zM6 15h20M11 20h.01M21 20h.01M10 24l-3 4M22 24l3 4",
  temple: "M16 2v4M10 12l6-6 6 6M8 12h16v3H8zM9 15v11M23 15v11M13 18h6v8h-6zM5 26h22v3H5z",
  school: "M4 12l12-6 12 6-12 6-12-6zM9 15v7c0 2 3 4 7 4s7-2 7-4v-7M28 12v8",
  bag: "M7 10h18l-1.5 18h-15zM12 10V8a4 4 0 0 1 8 0v2",
  river: "M3 12c3-3 6-3 9 0s6 3 9 0 5-3 8 0M3 19c3-3 6-3 9 0s6 3 9 0 5-3 8 0M3 26c3-3 6-3 9 0s6 3 9 0 5-3 8 0",
  palace: "M4 28h24M6 28V14h20v14M4 14h24M8 14l8-8 8 8M16 6V3M10 28v-9M22 28v-9M14 28v-5a2 2 0 0 1 4 0v5",
};

const items = [
  { icon: "train", title: "A station within the premises", copy: "Nav Dombivli station inside the township" },
  { icon: "temple", title: "Maharashtra’s biggest Swaminarayan temple", copy: "A landmark at the heart of the plan" },
  { icon: "school", title: "Singhania International School", copy: "Within the premises" },
  { icon: "bag", title: "A high street inside", copy: "Zudio, Reliance Smart, MR DIY, Lenskart & KFC" },
  { icon: "palace", title: "A palace-style clubhouse", copy: "Built, open and photographed on site" },
  { icon: "river", title: "Beside the river", copy: "Riverfront gardens and promenades" },
];

/** The township at a glance: six reasons, each with a drawn line icon. */
export default function Highlights() {
  return (
    <section className="st-high" id="highlights" aria-labelledby="st-high-title">
      <div className="cb-shell">
        <header className="cb-center-head">
          <p className="cb-label">Highlights</p>
          <h2 id="st-high-title" data-reveal>
            A city <em>within the city</em>
          </h2>
        </header>
        <ul className="st-high-grid">
          {items.map((item) => (
            <li key={item.title} data-reveal>
              <svg viewBox="0 0 32 32" aria-hidden="true">
                <path d={icons[item.icon]} />
              </svg>
              <strong>{item.title}</strong>
              <span>{item.copy}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
