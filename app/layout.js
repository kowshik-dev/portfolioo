import './globals.css';
import { profile } from './profile';

export const metadata = {
  metadataBase: new URL('https://kowshik.dev'),
  title: `${profile.name} — Developer Portfolio`,
  description: profile.bio,
  alternates: { canonical: '/' },
};

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
