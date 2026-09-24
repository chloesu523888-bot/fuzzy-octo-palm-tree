import type { Metadata, Viewport } from 'next';
import './globals.css';
import './v2.css';
import './v22.css';
export const metadata:Metadata={title:'CHLOE SU SCHOOL · Learn · Explore · Grow · Together',description:'和原创伙伴一起手写、思考、探索。每一小步，都有新发现。',manifest:'/manifest.webmanifest',icons:{icon:'/favicon.svg',apple:'/icon-192.png'},appleWebApp:{capable:true,statusBarStyle:'default',title:'CHLOE SU SCHOOL'}};
export const viewport:Viewport={width:'device-width',initialScale:1,themeColor:'#f7f8ee'};
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="zh-CN"><body>{children}</body></html>}
