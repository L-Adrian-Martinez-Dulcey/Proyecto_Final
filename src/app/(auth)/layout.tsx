export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div style={{ maxWidth: 400, margin: '40px auto', textAlign: 'center' }}>
      {children}
    </div>
  );
}