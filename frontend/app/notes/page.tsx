'use client'

import { useState, useEffect } from 'react'
import axios from 'axios'

interface Note {
  id: number
  studentId: number
  matiere: string
  valeur: number
}

interface Etudiant {
  id: number
  nom: string
}

export default function NotesPage() {
  const [notes, setNotes] = useState<Note[]>([])
  const [etudiants, setEtudiants] = useState<Etudiant[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingNote, setEditingNote] = useState<Note | null>(null)
  const [formData, setFormData] = useState({
    studentId: '',
    matiere: '',
    valeur: ''
  })

  const API_BASE = process.env.NODE_ENV === 'production' ? '/api' : 'http://localhost:8080/api'

  useEffect(() => {
    fetchNotes()
    fetchEtudiants()
  }, [])

  const fetchNotes = async () => {
    try {
      const response = await axios.get(`${API_BASE}/notes`)
      setNotes(response.data)
    } catch (error) {
      console.error('Error fetching grades:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchEtudiants = async () => {
    try {
      const response = await axios.get(`${API_BASE}/etudiants`)
      setEtudiants(response.data)
    } catch (error) {
      console.error('Error fetching students:', error)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const gradeValue = parseFloat(formData.valeur)
      if (gradeValue < 0 || gradeValue > 20) {
        alert('La note doit être entre 0 et 20')
        return
      }

      if (editingNote) {
        await axios.put(`${API_BASE}/notes/${editingNote.id}`, {
          studentId: parseInt(formData.studentId),
          matiere: formData.matiere,
          valeur: gradeValue
        })
      } else {
        await axios.post(`${API_BASE}/notes`, {
          studentId: parseInt(formData.studentId),
          matiere: formData.matiere,
          valeur: gradeValue
        })
      }
      
      setFormData({ studentId: '', matiere: '', valeur: '' })
      setEditingNote(null)
      setShowForm(false)
      fetchNotes()
    } catch (error) {
      console.error('Error saving grade:', error)
      alert('Erreur lors de la sauvegarde de la note')
    }
  }

  const handleEdit = (note: Note) => {
    setEditingNote(note)
    setFormData({
      studentId: note.studentId.toString(),
      matiere: note.matiere,
      valeur: note.valeur.toString()
    })
    setShowForm(true)
  }

  const handleDelete = async (id: number) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette note?')) {
      try {
        await axios.delete(`${API_BASE}/notes/${id}`)
        fetchNotes()
      } catch (error) {
        console.error('Error deleting grade:', error)
      }
    }
  }

  const getStudentName = (studentId: number) => {
    const student = etudiants.find(e => e.id === studentId)
    return student ? student.nom : 'Étudiant inconnu'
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
        <h1 className="text-3xl font-bold text-gray-900">Gestion des Notes</h1>
        <button
          onClick={() => setShowForm(true)}
          className="btn btn-primary"
        >
          Ajouter une note
        </button>
      </div>

      {showForm && (
        <div className="card mb-6">
          <h2 className="text-xl font-semibold mb-4">
            {editingNote ? 'Modifier une note' : 'Ajouter une note'}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Étudiant
              </label>
              <select
                required
                value={formData.studentId}
                onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}
                className="input"
              >
                <option value="">Sélectionner un étudiant</option>
                {etudiants.map((etudiant) => (
                  <option key={etudiant.id} value={etudiant.id}>
                    {etudiant.nom}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Matière
              </label>
              <input
                type="text"
                required
                value={formData.matiere}
                onChange={(e) => setFormData({ ...formData, matiere: e.target.value })}
                className="input"
                placeholder="ex: Mathématiques, Physique, etc."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Note (0-20)
              </label>
              <input
                type="number"
                required
                min="0"
                max="20"
                step="0.5"
                value={formData.valeur}
                onChange={(e) => setFormData({ ...formData, valeur: e.target.value })}
                className="input"
              />
            </div>
            <div className="flex space-x-2">
              <button type="submit" className="btn btn-primary">
                {editingNote ? 'Modifier' : 'Ajouter'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowForm(false)
                  setEditingNote(null)
                  setFormData({ studentId: '', matiere: '', valeur: '' })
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
        <h2 className="text-xl font-semibold mb-4">Liste des notes</h2>
        {notes.length === 0 ? (
          <p className="text-gray-500">Aucune note trouvée</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    ID
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Étudiant
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Matière
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Note
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {notes.map((note) => (
                  <tr key={note.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {note.id}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {getStudentName(note.studentId)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {note.matiere}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      <span className={`font-semibold ${
                        note.valeur >= 10 ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {note.valeur}/20
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button
                        onClick={() => handleEdit(note)}
                        className="text-primary-600 hover:text-primary-900 mr-3"
                      >
                        Modifier
                      </button>
                      <button
                        onClick={() => handleDelete(note.id)}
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
