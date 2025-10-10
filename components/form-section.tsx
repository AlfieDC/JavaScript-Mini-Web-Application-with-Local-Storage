"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { AlertCircle } from "lucide-react"
import type { FormData, FormErrors } from "@/types"

interface FormSectionProps {
  onSubmit: (data: FormData) => void
  editingEntry: FormData | null
  onCancelEdit: () => void
}

export function FormSection({ onSubmit, editingEntry, onCancelEdit }: FormSectionProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
    phone: "",
    address: "",
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [showSuccess, setShowSuccess] = useState(false)

  useEffect(() => {
    if (editingEntry) {
      setFormData({
        name: editingEntry.name,
        email: editingEntry.email,
        age: editingEntry.age.toString(),
        phone: editingEntry.phone,
        address: editingEntry.address,
      })
    }
  }, [editingEntry])

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = "Name is required"
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters"
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!formData.email.trim()) {
      newErrors.email = "Email is required"
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Please enter a valid email address"
    }

    // Age validation
    const age = Number.parseInt(formData.age)
    if (!formData.age) {
      newErrors.age = "Age is required"
    } else if (isNaN(age) || age < 18) {
      newErrors.age = "Age must be 18 or above"
    } else if (age > 120) {
      newErrors.age = "Please enter a valid age"
    }

    const phoneRegex = /^(\+63|0)9\d{9}$/
    const cleanPhone = formData.phone.replace(/\s/g, "")
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required"
    } else if (!phoneRegex.test(cleanPhone)) {
      newErrors.phone = "Please enter a valid Philippine mobile number (e.g., 09XX XXX XXXX)"
    }

    // Address validation
    if (!formData.address.trim()) {
      newErrors.address = "Address is required"
    } else if (formData.address.trim().length < 5) {
      newErrors.address = "Address must be at least 5 characters"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (validateForm()) {
      const data: FormData = {
        id: editingEntry?.id || Date.now().toString(),
        name: formData.name.trim(),
        email: formData.email.trim(),
        age: Number.parseInt(formData.age),
        phone: formData.phone.trim(),
        address: formData.address.trim(),
        timestamp: editingEntry?.timestamp || new Date().toISOString(),
      }

      onSubmit(data)

      if (!editingEntry) {
        setFormData({
          name: "",
          email: "",
          age: "",
          phone: "",
          address: "",
        })
        setShowSuccess(true)
        setTimeout(() => setShowSuccess(false), 3000)
      }

      setErrors({})
    }
  }

  const handleCancel = () => {
    setFormData({
      name: "",
      email: "",
      age: "",
      phone: "",
      address: "",
    })
    setErrors({})
    onCancelEdit()
  }

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    // Only allow numbers, plus sign at start, and spaces
    if (value === "" || /^[\d\s+]*$/.test(value)) {
      setFormData({ ...formData, phone: value })
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {showSuccess && (
        <Alert className="bg-success/10 border-success/20">
          <AlertDescription className="text-success-foreground">
            Entry successfully saved to local storage!
          </AlertDescription>
        </Alert>
      )}

      <div className="space-y-2">
        <Label htmlFor="name">Full Name *</Label>
        <Input
          id="name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          placeholder="Enter your full name"
          className={errors.name ? "border-error" : ""}
        />
        {errors.name && (
          <div className="flex items-center gap-1 text-sm text-red-600">
            <AlertCircle className="h-4 w-4" />
            <span>{errors.name}</span>
          </div>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">Email Address *</Label>
        <Input
          id="email"
          type="email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          placeholder="example@email.com"
          className={errors.email ? "border-error" : ""}
        />
        {errors.email && (
          <div className="flex items-center gap-1 text-sm text-destructive">
            <AlertCircle className="h-4 w-4" />
            <span>{errors.email}</span>
          </div>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="age">Age *</Label>
        <Input
          id="age"
          type="number"
          value={formData.age}
          onChange={(e) => setFormData({ ...formData, age: e.target.value })}
          placeholder="Must be 18 or above"
          className={errors.age ? "border-error" : ""}
        />
        {errors.age && (
          <div className="flex items-center gap-1 text-sm text-destructive-foreground">
            <AlertCircle className="h-4 w-4" />
            <span>{errors.age}</span>
          </div>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="phone">Phone Number *</Label>
        <Input
          id="phone"
          type="tel"
          value={formData.phone}
          onChange={handlePhoneChange}
          placeholder="09XX XXX XXXX"
          className={errors.phone ? "border-error" : ""}
        />
        {errors.phone && (
          <div className="flex items-center gap-1 text-sm text-destructive-foreground">
            <AlertCircle className="h-4 w-4" />
            <span>{errors.phone}</span>
          </div>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="address">Address *</Label>
        <Input
          id="address"
          value={formData.address}
          onChange={(e) => setFormData({ ...formData, address: e.target.value })}
          placeholder="Enter your full address"
          className={errors.address ? "border-error" : ""}
        />
        {errors.address && (
          <div className="flex items-center gap-1 text-sm text-destructive-foreground">
            <AlertCircle className="h-4 w-4" />
            <span>{errors.address}</span>
          </div>
        )}
      </div>

      <div className="flex gap-2 pt-2">
        <Button type="submit" className="flex-1">
          {editingEntry ? "Update Entry" : "Submit"}
        </Button>
        {editingEntry && (
          <Button type="button" variant="outline" onClick={handleCancel}>
            Cancel
          </Button>
        )}
      </div>
    </form>
  )
}
