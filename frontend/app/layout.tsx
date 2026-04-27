import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import Link from 'next/link'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Gestion des Étudiants',
  description: 'Application de gestion des étudiants et des départements',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body className={inter.className}>
        <div className="min-h-screen bg-gray-50">
          <nav className="bg-primary-600 text-white shadow-lg">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between h-16">
                <div className="flex items-center">
                  <h1 className="text-xl font-bold">Gestion des Étudiants</h1>
                </div>
                <div className="flex items-center space-x-4">
                  <Link href="/etudiants" className="hover:text-primary-200 px-3 py-2 rounded-md text-sm font-medium">
                    Étudiants
                  </Link>
                  <Link href="/departements" className="hover:text-primary-200 px-3 py-2 rounded-md text-sm font-medium">
                    Départements
                  </Link>
                  <Link href="/notes" className="hover:text-primary-200 px-3 py-2 rounded-md text-sm font-medium">
                    Notes
                  </Link>
                </div>
              </div>
            </div>
          </nav>
          <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
            {children}
          </main>
        </div>
      </body>
    </html>
  )
}
