import type { Metadata } from 'next'
import './globals.css'
import { Toaster } from 'react-hot-toast'
import Sidebar from '@/components/Sidebar'
import TopBar from '@/components/TopBar'
import ThemeProvider from '@/components/ThemeProvider'

export const metadata: Metadata = {
  title: 'MF Inventory',
  description: 'Professional inventory management system',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <div className="flex h-screen overflow-hidden" style={{ background: 'var(--bg-page)' }}>
            <Sidebar />
            <div className="flex flex-1 flex-col overflow-hidden min-w-0">
              <TopBar />
              <main className="flex-1 overflow-y-auto p-5 lg:p-7">
                {children}
              </main>
            </div>
          </div>
          <Toaster
            position="top-right"
            toastOptions={{
              style: {
                background: '#ffffff',
                color: '#0f172a',
                border: '1px solid #e2e8f0',
                borderRadius: '10px',
                fontSize: '13px',
                fontFamily: 'Inter, sans-serif',
                boxShadow: '0 10px 15px rgba(0,0,0,0.08)',
              },
              success: { iconTheme: { primary: '#16a34a', secondary: '#f0fdf4' } },
              error:   { iconTheme: { primary: '#dc2626', secondary: '#fef2f2' } },
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  )
}
