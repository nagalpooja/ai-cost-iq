export default function ToolLogos() {
  const tools = [
    "ChatGPT",
    "Claude",
    "Cursor",
    "Copilot",
    "Gemini",
    "OpenAI"
  ];

  return (
    <section className="py-16">

      <p className="text-center text-gray-400 mb-8">
        Trusted AI ecosystem
      </p>

      <div className="flex justify-center flex-wrap gap-5">

        {tools.map((tool) => (

          <div
            key={tool}
            className="px-6 py-4 rounded-2xl bg-white/5 border border-white/10 hover:scale-110 transition"
          >
            {tool}
          </div>

        ))}

      </div>

    </section>
  );
}