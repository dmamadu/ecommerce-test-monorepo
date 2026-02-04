'use client'

import React from 'react'
import { useRouter } from 'next/navigation'
import AddProfileForm from "@/components/forms/AddProfileForm";

export default function AddProfilePage() {
    const router = useRouter()

    const handleSubmit = (profileData: any) => {
        // Handle form submission
        console.log('Profile data submitted:', profileData)

        // TODO: Send to API
        // await fetch('/api/profiles', {
        //   method: 'POST',
        //   body: JSON.stringify(profileData),
        // })

        // Redirect to profiles list
        router.push('/profiles')
    }

    const handleCancel = () => {
        router.push('/profiles')
    }

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <div className="max-w-7xl mx-auto">
                <AddProfileForm
                    onSubmit={handleSubmit}
                    onCancel={handleCancel}
                />
            </div>
        </div>
    )
}