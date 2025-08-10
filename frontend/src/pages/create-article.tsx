export default function Athletes() {
  return (
    <section>
      <h2 className="text-2xl font-semibold tracking-tight">Create a Post</h2>
      <p className="mt-2 text-gray-600">
        Draft and manage your posts here.
      </p>

      <form className="mt-6 space-y-4 rounded-2xl border bg-white p-4 shadow-sm">
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Title
          </label>
          <input
            type="text"
            placeholder="Post title"
            className="mt-1 w-full rounded-xl border px-3 py-2 outline-none ring-0 focus:border-gray-900"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Content
          </label>
          <textarea
            placeholder="Write something awesome..."
            rows={6}
            className="mt-1 w-full rounded-xl border px-3 py-2 outline-none ring-0 focus:border-gray-900"
          />
        </div>

        <div className="flex items-center justify-end gap-2">
          <button
            type="button"
            className="rounded-xl border px-4 py-2 text-sm hover:bg-gray-50"
          >
            Save Draft
          </button>
          <button
            type="submit"
            className="rounded-xl bg-gray-900 px-4 py-2 text-sm font-semibold text-white hover:bg-black"
          >
            Publish
          </button>
        </div>
      </form>
    </section>
  );
}
