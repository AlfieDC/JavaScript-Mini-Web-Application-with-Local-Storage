"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { FormSection } from "@/components/form-section"
import { DataTable } from "@/components/data-table"
import type { FormData } from "@/types"

export default function Home() {
  const [entries, setEntries] = useState<FormData[]>([])
  const [editingEntry, setEditingEntry] = useState<FormData | null>(null)

  useEffect(() => {
    loadEntries()
  }, [])

  const loadEntries = () => {
    const stored = localStorage.getItem("formEntries")
    if (stored) {
      setEntries(JSON.parse(stored))
    } else {
      const sampleData: FormData[] = [
        {
          id: crypto.randomUUID(),
          name: "Juan Dela Cruz",
          email: "juan.delacruz@email.com",
          age: 25,
          phone: "09171234567",
          address: "123 Rizal Street, Manila, Philippines",
          timestamp: new Date(Date.now() - 86400000 * 5).toISOString(),
        },
        {
          id: crypto.randomUUID(),
          name: "Maria Santos",
          email: "maria.santos@email.com",
          age: 30,
          phone: "09281234567",
          address: "456 Bonifacio Avenue, Quezon City, Philippines",
          timestamp: new Date(Date.now() - 86400000 * 4).toISOString(),
        },
        {
          id: crypto.randomUUID(),
          name: "Pedro Reyes",
          email: "pedro.reyes@email.com",
          age: 22,
          phone: "09391234567",
          address: "789 Mabini Street, Makati, Philippines",
          timestamp: new Date(Date.now() - 86400000 * 3).toISOString(),
        },
        {
          id: crypto.randomUUID(),
          name: "Ana Garcia",
          email: "ana.garcia@email.com",
          age: 28,
          phone: "09451234567",
          address: "321 Luna Road, Pasig, Philippines",
          timestamp: new Date(Date.now() - 86400000 * 2).toISOString(),
        },
        {
          id: crypto.randomUUID(),
          name: "Carlos Mendoza",
          email: "carlos.mendoza@email.com",
          age: 35,
          phone: "09561234567",
          address: "654 Aguinaldo Highway, Cavite, Philippines",
          timestamp: new Date(Date.now() - 86400000).toISOString(),
        },
        {
          id: crypto.randomUUID(),
          name: "Sofia Ramos",
          email: "sofia.ramos@email.com",
          age: 24,
          phone: "09671234567",
          address: "987 Del Pilar Street, Cebu City, Philippines",
          timestamp: new Date(Date.now() - 86400000 * 6).toISOString(),
        },
        {
          id: crypto.randomUUID(),
          name: "Miguel Torres",
          email: "miguel.torres@email.com",
          age: 31,
          phone: "09781234567",
          address: "147 Roxas Boulevard, Pasay, Philippines",
          timestamp: new Date(Date.now() - 86400000 * 7).toISOString(),
        },
      ]
      localStorage.setItem("formEntries", JSON.stringify(sampleData))
      setEntries(sampleData)
    }
  }

  const saveToLocalStorage = (data: FormData[]) => {
    localStorage.setItem("formEntries", JSON.stringify(data))
    setEntries(data)
  }

  const handleSubmit = (data: FormData) => {
    if (editingEntry) {
      const updated = entries.map((entry) => (entry.id === editingEntry.id ? data : entry))
      saveToLocalStorage(updated)
      setEditingEntry(null)
    } else {
      saveToLocalStorage([...entries, data])
    }
  }

  const handleEdit = (entry: FormData) => {
    setEditingEntry(entry)
  }

  const handleDelete = (id: string) => {
    if (window.confirm("Are you sure you want to delete this entry?")) {
      const filtered = entries.filter((entry) => entry.id !== id)
      saveToLocalStorage(filtered)
    }
  }

  const handleClearAll = () => {
    if (window.confirm("Are you sure you want to delete all entries?")) {
      localStorage.removeItem("formEntries")
      setEntries([])
    }
  }

  const handleCancelEdit = () => {
    setEditingEntry(null)
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-gradient-from via-gradient-via to-gradient-to py-12 px-4">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold text-foreground">User Registration System</h1>
          <p className="text-muted-foreground">JavaScript Mini Web Application with Local Storage</p>
        </div>

        <div className="space-y-8">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle>{editingEntry ? "Edit Entry" : "Registration Form"}</CardTitle>
              <CardDescription>
                {editingEntry ? "Update the entry details" : "Fill in all required fields to register"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <FormSection onSubmit={handleSubmit} editingEntry={editingEntry} onCancelEdit={handleCancelEdit} />
            </CardContent>
          </Card>

          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle>Registered Entries</CardTitle>
              <CardDescription>
                {entries.length} {entries.length === 1 ? "entry" : "entries"} stored in local storage
              </CardDescription>
            </CardHeader>
            <CardContent>
              <DataTable entries={entries} onEdit={handleEdit} onDelete={handleDelete} onClearAll={handleClearAll} />
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  )
}
