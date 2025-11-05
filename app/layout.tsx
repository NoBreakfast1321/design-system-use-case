import "./javascript/entrypoints/application.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="catalyst-app">{children}</body>
    </html>
  );
}
