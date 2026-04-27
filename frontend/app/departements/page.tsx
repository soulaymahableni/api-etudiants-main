'use client'

import { useState, useEffect } from 'react'
import axios from 'axios'

interface Departement {
  id: number
  nom: string
}

export default function DepartementsPage() {
  const [departements, setDepartements] = useState<Departement[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingDepartement, setEditingDepartement] = useState<Departement | null>(null)
  const [formData, setFormData] = useState({
    nom: ''
  })

  const API_BASE = process.env.NODE_ENV === 'production' ? '/api' : 'http://localhost:8080/api'

  useEffect(() => {
    fetchDepartements()
  }, [])

  const fetchDepartements = async () => {
    try {
      const response = await axios.get(`${API_BASE}/departements`)
      setDepartements(response.data)
    } catch (error) {
      console.error('Error fetching departments:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      if (editingDepartement) {
        await axios.put(`${API_BASE}/departements/${editingDepartement.id}`, formData)
      } else {
        await axios.post(`${API_BASE}/departements`, formData)
      }
      
      setFormData({ nom: '' })
      setEditingDepartement(null)
      setShowForm(false)
      fetchDepartements()
    } catch (error) {
      console.error('Error saving department:', error)
    }
  }

  const handleEdit = (departement: Departement) => {
    setEditingDepartement(departement)
    setFormData({ nom: departement.nom })
    setShowForm(true)
  }

  const handleDelete = async (id: number) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce département?')) {
      try {
        await axios.delete(`${API_BASE}/departements/${id}`)
        fetchDepartements()
      } catch (error) {
        console.error('Error deleting department:', error)
      }
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-lg">Chargement...</div>
      </div>
    )
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Gestion des Départements</h1>
        <button
          onClick={() => setShowForm(true)}
          className="btn btn-primary"
        >
          Ajouter un département
        </button>
      </div>

      {showForm && (
        <div className="card mb-6">
          <h2 className="text-xl font-semibold mb-4">
            {editingDepartement ? 'Modifier un département' : 'Ajouter un département'}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nom du département
              </label>
              <input
                type="text"
                required
                value={formData.nom}
                onChange={(e) => setFormData({ nom: e.target.value })}
                className="input"
              />
            </div>
            <div className="flex space-x-2">
              <button type="submit" className="btn btn-primary">
                {editingDepartement ? 'Modifier' : 'Ajouter'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowForm(false)
                  setEditingDepartement(null)
                  setFormData({ nom: '' })
                }}
                className="btn btn-secondary"
              >
                Annuler
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="card">
        <h2 className="text-xl font-semibold mb-4">Liste des départements</h2>
        {departements.length === 0 ? (
          <p className="text-gray-500">Aucun département trouvé</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {departements.map((departement) => (
              <div key={departement.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {departement.nom}
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  ID: {departement.id}
                </p>
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleEdit(departement)}
                    className="btn btn-secondary text-sm"
                  >
                    Modifier
                  </button>
                  <button
                    onClick={() => handleDelete(departement.id)}
                    className="btn btn-danger text-sm"
                  >
                    Supprimer
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
