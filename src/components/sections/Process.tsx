const steps = [
  { n: '01', title: 'Engage', body: 'We begin with conversation — your collection, the artist, the work.' },
  { n: '02', title: 'Experience', body: 'I sit with the work. Study it. Let it speak before I write a word.' },
  { n: '03', title: 'Write', body: 'An OAR review is crafted with scholarship, clarity and emotional resonance.' },
  { n: '04', title: 'Preserve', body: 'The finished review becomes part of your work\'s public record — a lasting legacy.' },
];

export default function Process() {
  return (
    <section className="py-24 bg-ink text-canvas">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-3xl mb-16">
          <p className="text-xs uppercase tracking-[0.3em] text-ochre mb-4">
            The Process
          </p>
          <h2 className="text-4xl md:text-5xl font-serif leading-tight">
            Every review is a collaborative act of seeing.
          </h2>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {steps.map((s) => (
            <div key={s.n}>
              <p className="text-ochre text-3xl font-serif mb-4">{s.n}</p>
              <h3 className="text-xl font-serif mb-2">{s.title}</h3>
              <p className="text-canvas/70 text-sm leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}