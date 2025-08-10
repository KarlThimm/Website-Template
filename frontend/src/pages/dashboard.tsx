export default function Dashboard() {
  return (
    <section>
      <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
      <p className="mt-3 text-gray-600">
        Welcome to FatLete! This is your dashboard page.
      </p>

      {/* Example content cards */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-2xl border bg-white p-4 shadow-sm">
          <h3 className="text-sm font-semibold">Quick Stat A</h3>
          <p className="mt-2 text-3xl font-bold">128</p>
          <p className="mt-1 text-xs text-gray-500">vs. last week +12%</p>
        </div>
        <div className="rounded-2xl border bg-white p-4 shadow-sm">
          <h3 className="text-sm font-semibold">Quick Stat B</h3>
          <p className="mt-2 text-3xl font-bold">56</p>
          <p className="mt-1 text-xs text-gray-500">vs. last week -3%</p>
        </div>
        <div className="rounded-2xl border bg-white p-4 shadow-sm">
          <h3 className="text-sm font-semibold">Quick Stat C</h3>
          <p className="mt-2 text-3xl font-bold">914</p>
          <p className="mt-1 text-xs text-gray-500">total to date</p>
        </div>
      </div>
    </section>
  );
}
