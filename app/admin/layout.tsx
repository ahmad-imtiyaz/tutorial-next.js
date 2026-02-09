export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className="flex">
      <aside className="w-64 bg-gray-200 p-4">
        Sidebar Dashboard
      </aside>

      <main className="flex-1 p-6">
        {children}
      </main>
    </section>
  );
}
