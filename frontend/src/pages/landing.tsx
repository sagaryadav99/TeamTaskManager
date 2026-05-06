import { Link } from "react-router-dom";

export function Landing() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-20 text-center">
      <span className="text-xs font-medium uppercase tracking-widest text-muted-foreground border rounded-full px-3 py-1 mb-6">
        Project management, simplified
      </span>

      <h1 className="text-5xl font-bold tracking-tight mb-4">
        Manage tasks. <br />
        <span className="text-emerald-600">Move together.</span>
      </h1>

      <p className="text-muted-foreground text-lg max-w-md mb-10">
        Assign tasks, track progress, and collaborate with your team — all in
        one place.
      </p>

      <div className="flex gap-3 mb-16">
        <Link to="/signup">
          <button className="bg-emerald-600 text-white px-6 py-2.5 rounded-md font-medium hover:bg-emerald-700 transition cursor-pointer">
            Get started
          </button>
        </Link>
        <button className="border px-6 py-2.5 rounded-md font-medium hover:bg-muted transition">
          Learn more
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl w-full text-left">
        {[
          {
            title: "Team roles",
            desc: "Assign admins and members with fine-grained control.",
          },
          {
            title: "Task tracking",
            desc: "Todo, in progress, done — always know what's next.",
          },
          {
            title: "Projects",
            desc: "Organise work into projects and keep teams focused.",
          },
        ].map((card) => (
          <div key={card.title} className="border rounded-xl p-5">
            <p className="font-medium mb-1">{card.title}</p>
            <p className="text-sm text-muted-foreground">{card.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
