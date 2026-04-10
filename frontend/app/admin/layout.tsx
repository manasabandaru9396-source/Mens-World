export const metadata = {
  title: 'Admin Dashboard - Men\'s World',
  description: 'Admin management dashboard for Men\'s World',
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="admin-layout">
      {children}
    </div>
  );
}
