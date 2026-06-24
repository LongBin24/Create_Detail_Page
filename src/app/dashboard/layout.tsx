export default function Layout({
  children,
  analytics,
  team,
}: {
  children: React.ReactNode;
  analytics: React.ReactNode;
  team: React.ReactNode;
}) {
  return (
      <body>
        {children}
        {analytics}
        {team}
      </body>
  );
}
