import type { Metadata } from 'next'
import { Syne, DM_Sans } from 'next/font/google'
import './globals.css'
import Navbar from '../components/Navbar'

const syne = Syne({ subsets: ['latin'], variable: '--font-syne' })
const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-dm' })

export const metadata: Metadata = {
  title: 'Jeff | ML & Automation Engineer',
  description: 'MSc Researcher and Automation Engineer specializing in AI, Machine Learning, IoT, and Industrial Systems across Morocco and West Africa.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${syne.variable} ${dmSans.variable} font-sans bg-[#0a0a0f] antialiased`}>
        <Navbar />
        {children}
        <footer className="border-t border-gray-800/60 mt-20">
          <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-sm">
            <p>© 2025 Jeff · Built with Next.js & Tailwind</p>
            <div className="flex gap-6">
              <a href="https://github.com/jeffyoo19" target="_blank" className="hover:text-cyan-400 transition-colors">GitHub</a>
              <a href="/contact" className="hover:text-cyan-400 transition-colors">Contact</a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}
