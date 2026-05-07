import Link from 'next/link';
import { ReactNode } from 'react';

const links = ['generator','prompt-builder','library','templates','pricing','settings','admin'];
export default function Layout({children}:{children:ReactNode}) {
  return <div className='min-h-screen'><header className='sticky top-0 z-50 border-b border-white/10 bg-black/50 backdrop-blur'><nav className='mx-auto flex max-w-7xl items-center justify-between p-4'><Link href='/' className='text-xl font-bold'>Prompt2Video AI</Link><div className='hidden gap-4 md:flex'>{links.map(l=><Link key={l} href={`/${l}`} className='text-sm capitalize text-white/80 hover:text-white'>{l.replace('-',' ')}</Link>)}</div></nav></header><main className='mx-auto max-w-7xl p-4'>{children}</main></div>;
}
