'use client'

import { useState, useEffect } from 'react'
import axios from 'axios'

interface Etudiant {
  id: number
  cin: string
  nom: string
  dateNaissance: string
  departementId?: number
}

interface Departement {
  id: number
  nom: string
}

export default function EtudiantsPage() {
  const [etudiants, setEtudiants] = useState<Etudiant[]>([])
  const [departements, setDepartements] = useState<Departement[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingEtudiant, setEditingEtudiant] = useState<Etudiant | null>(null)
  const [formData, setFormData] = useState({
    cin: '',
    nom: '',
    dateNaissance: '',
    departementId: ''
  })

  const API_BASE = process.env.NODE_ENV === 'production' ? '/api' : 'http://localhost:8080/api'

  useEffect(() => {
    fetchEtudiants()
    fetchDepartements()
  }, [])

  const fetchEtudiants = async () => {
    try {
      const response = await axios.get(`${API_BASE}/etudiants`)
      setEtudiants(response.data)
    } catch (error) {
      console.error('Error fetching students:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchDepartements = async () => {
    try {
      const response = await axios.get(`${API_BASE}/departements`)
      setDepartements(response.data)
    } catch (error) {
      console.error('Error fetching departments:', error)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      if (editingEtudiant) {
        await axios.put(`${API_BASE}/etudiants/${editingEtudiant.id}`, {
          ...formData,
          departementId: formData.departementId ? parseInt(formData.departementId) : null
        })
      } else {
        await axios.post(`${API_BASE}/etudiants`, {
          ...formData,
          departementId: formData.departementId ? parseInt(formData.departementId) : null
        })
      }
      
      setFormData({ cin: '', nom: '', dateNaissance: '', departementId: '' })
      setEditingEtudiant(null)
      setShowForm(false)
      fetchEtudiants()
    } catch (error) {
      console.error('Error saving student:', error)
    }
  }

  const handleEdit = (etudiant: Etudiant) => {
    setEditingEtudiant(etudiant)
    setFormData({
      cin: etudiant.cin,
      nom: etudiant.nom,
      dateNaissance: etudiant.dateNaissance,
      departementId: etudiant.departementId?.toString() || ''
    })
    setShowForm(true)
  }

  const handleDelete = async (id: number) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer cet étudiant?')) {
      try {
        await axios.delete(`${API_BASE}/etudiants/${id}`)
        fetchEtudiants()
      } catch (error) {
        console.error('Error deleting student:', error)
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
        <h1 className="text-3xl font-bold text-gray-900">Gestion des Étudiants</h1>
        <button
          onClick={() => setShowForm(true)}
          className="btn btn-primary"
        >
          Ajouter un étudiant
        </button>
      </div>

      {showForm && (
        <div className="card mb-6">
          <h2 className="text-xl font-semibold mb-4">
            {editingEtudiant ? 'Modifier un étudiant' : 'Ajouter un étudiant'}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                CIN
              </label>
              <input
                type="text"
                required
                value={formData.cin}
                onChange={(e) => setFormData({ ...formData, cin: e.target.value })}
                className="input"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nom
              </label>
              <input
                type="text"
                required
                value={formData.nom}
                onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                className="input"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Date de naissance
              </label>
              <input
                type="date"
                required
                value={formData.dateNaissance}
                onChange={(e) => setFormData({ ...formData, dateNaissance: e.target.value })}
                className="input"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Département
              </label>
              <select
                value={formData.departementId}
                onChange={(e) => setFormData({ ...formData, departementId: e.target.value })}
                className="input"
              >
                <option value="">Sélectionner un département</option>
                {departements.map((dept) => (
                  <option key={dept.id} value={dept.id}>
                    {dept.nom}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex space-x-2">
              <button type="submit" className="btn btn-primary">
                {editingEtudiant ? 'Modifier' : 'Ajouter'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowForm(false)
                  setEditingEtudiant(null)
                  setFormData({ cin: '', nom: '', dateNaissance: '', departementId: '' })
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
        <h2 className="text-xl font-semibold mb-4">Liste des étudiants</h2>
        {etudiants.length === 0 ? (
          <p className="text-gray-500">Aucun étudiant trouvé</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    ID
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    CIN
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Nom
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date de naissance
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Département
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {etudiants.map((etudiant) => (
                  <tr key={etudiant.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {etudiant.id}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {etudiant.cin}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {etudiant.nom}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {etudiant.dateNaissance}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {etudiant.departementId 
                        ? departements.find(d => d.id === etudiant.departementId)?.nom || 'N/A'
                        : 'Non assigné'
                      }
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button
                        onClick={() => handleEdit(etudiant)}
                        className="text-primary-600 hover:text-primary-900 mr-3"
                      >
                        Modifier
                      </button>
                      <button
                        onClick={() => handleDelete(etudiant.id)}
                        className="text-red-600 hover:text-red-900"
                      >
                        Supprimer
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
