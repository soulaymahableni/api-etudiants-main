import Link from 'next/link'

export default function Home() {
  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">
        Bienvenue dans l'Application de Gestion des Étudiants
      </h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
        <Link href="/etudiants" className="card hover:shadow-lg transition-shadow duration-200">
          <div className="text-center">
            <div className="text-primary-600 text-4xl mb-4">👥</div>
            <h2 className="text-xl font-semibold mb-2">Étudiants</h2>
            <p className="text-gray-600">Gérer les étudiants, leurs informations et leurs départements</p>
          </div>
        </Link>
        
        <Link href="/departements" className="card hover:shadow-lg transition-shadow duration-200">
          <div className="text-center">
            <div className="text-primary-600 text-4xl mb-4">🏢</div>
            <h2 className="text-xl font-semibold mb-2">Départements</h2>
            <p className="text-gray-600">Administrer les départements et leurs étudiants</p>
          </div>
        </Link>
        
        <Link href="/notes" className="card hover:shadow-lg transition-shadow duration-200">
          <div className="text-center">
            <div className="text-primary-600 text-4xl mb-4">📝</div>
            <h2 className="text-xl font-semibold mb-2">Notes</h2>
            <p className="text-gray-600">Consulter et gérer les notes des étudiants</p>
          </div>
        </Link>
      </div>
    </div>
  )
}
