const posts = [
  {
    title: "Welcome to my blog",
    excerpt: "A first post introducing what this blog is about and what you can expect to read here.",
    date: "Dec 1, 2026",
    category: "General",
  },
  {
    title: "How I built this site",
    excerpt: "From a blank folder to a live website using Next.js, GitHub, and Vercel.",
    date: "Dec 1, 2026",
    category: "Tech",
  },
  {
    title: "Lessons from my first week",
    excerpt: "What went well, what broke, and what I would do differently next time.",
    date: "Dec 1, 2026",
    category: "Journal",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Header */}
      <header className="border-b border-slate-200">
        <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <a href="/" className="flex items-center gap-2 text-xl font-bold text-sky-900">
  <span>🦋</span>
  <span>The BlueButterfly</span>
</a>
          <div className="flex gap-6 text-sm text-slate-600">
            <a href="/" className="hover:text-slate-900">Home</a>
            <a href="/about" className="hover:text-slate-900">About</a>
            <a href="/contact" className="hover:text-slate-900">Contact</a>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="bg-gradient-to-b from-sky-50 to-white">
  <div className="mx-auto max-w-5xl px-6 py-20 text-center">
    <p className="text-sm font-medium uppercase tracking-widest text-sky-600">
      Many Voices, Mixed Ink
    </p>
    <h1 className="mt-4 text-4xl font-bold tracking-tight text-sky-950 sm:text-5xl">
      Poems, stories, ideas, and everything in between
    </h1>
    <p className="mx-auto mt-4 max-w-xl text-lg text-slate-600">
      Real life stories, tech, motivation, book reviews, and a little love for animals.
    </p>
    <a
      href="#latest"
      className="mt-8 inline-block rounded-full bg-sky-700 px-6 py-3 text-sm font-medium text-white hover:bg-sky-800"
    >
      Read latest posts
    </a>
  </div>
</section>

      {/* Latest posts */}
      <section id="latest" className="mx-auto max-w-5xl px-6 pb-20">
        <h2 className="mb-8 text-2xl font-semibold">Latest posts</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <article
              key={post.title}
              className="rounded-xl border border-slate-200 p-6 transition hover:shadow-md"
            >
              <span className="text-xs font-medium uppercase tracking-wide text-indigo-600">
                {post.category}
              </span>
              <h3 className="mt-2 text-lg font-semibold">{post.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{post.excerpt}</p>
              <p className="mt-4 text-xs text-slate-400">{post.date}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-8 text-center text-sm text-slate-500">
  🦋 © 2026 The BlueButterfly. Many Voices, Mixed Ink.
</footer>
    </div>
  );
}