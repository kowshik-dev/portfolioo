import './globals.css';
import {profile} from './profile';
export const metadata={metadataBase:new URL('https://kowshik.dev'),title:{default:'Kowshik — MERN stack developer · Backend focused',template:'%s | Kowshik'},description:profile.bio,openGraph:{title:'Kowshik — MERN stack developer · Backend focused',description:profile.bio,type:'website',url:'https://kowshik.dev'},robots:{index:true,follow:true}};
export default function RootLayout({children}) {return <html lang="en"><body>{children}</body></html>}
