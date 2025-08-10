export default function Settings() {
  return (
    <section>
      <h2 className="text-2xl font-semibold tracking-tight">Settings</h2>
      <p className="mt-2 text-gray-600">Adjust your preferences.</p>

      <div className="mt-6 space-y-4">
        <div className="rounded-2xl border bg-white p-4 shadow-sm">
          <h3 className="text-sm font-semibold">Profile</h3>
          <p className="mt-1 text-sm text-gray-600">
            Basic profile settings go here.
          </p>
        </div>

        <div className="rounded-2xl border bg-white p-4 shadow-sm">
          <h3 className="text-sm font-semibold">Notifications</h3>
          <p className="mt-1 text-sm text-gray-600">
            Set up how you’d like to be notified.
          </p>
        </div>
      </div>
    </section>
  );
}
