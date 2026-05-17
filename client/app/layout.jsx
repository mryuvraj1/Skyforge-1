import './globals.css';

export const metadata = {
  title: 'GTXNodes Dashboard',
  description: 'Premium game hosting dashboard platform'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
