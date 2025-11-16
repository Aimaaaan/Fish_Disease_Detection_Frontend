// app/login/layout.tsx
export const dynamic = "force-dynamic";

export default function LoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // This layout intentionally returns only the page content (no Navbar)
  return <>{children}</>;
}
