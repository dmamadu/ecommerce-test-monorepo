'use client'

import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import AddShopForm from '@/components/forms/AddShopForm'

interface EditShopPageProps {
    params: {
        id: string
    }
}

export default function EditShopPage({ params }: EditShopPageProps) {
    const router = useRouter()
    const [shopData, setShopData] = useState<any>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        // Fetch shop data
        const fetchShop = async () => {
            try {
                // TODO: Replace with actual API call
                // const response = await fetch(`/api/shops/${params.id}`)
                // const data = await response.json()

                // Mock data for demonstration
                const mockData = {
                    name: 'You&Me',
                    rccm: '098009909990',
                    email: 'youetmeshop@example.com',
                    phoneNumber: '07 12 34 56 78',
                    description: '<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus in rutrum justo, at scelerisque ante. Suspendisse id nulla leo. In sagittis posuere tellus hendrerit posuere. Maecenas tortor elit, hendrerit quis dignissim vitae, ullamcorper id lacus. Nulla facilisi. Cras iaculis sem nec metus feugiat fermentum. Nulla facilisi.</p>',
                    status: 'active' as const,
                    managerFirstName: 'Jean-Marc',
                    managerLastName: 'AKE',
                    managerEmail: 'ake.jean@example.com',
                    managerPhone: '05 22 33 44 55',
                }

                setShopData(mockData)
            } catch (error) {
                console.error('Error fetching shop:', error)
            } finally {
                setLoading(false)
            }
        }

        fetchShop()
    }, [params.id])

    const handleSubmit = async (updatedData: any) => {
        // Handle form submission
        console.log('Shop data updated:', updatedData)

        // TODO: Send to API
        // await fetch(`/api/shops/${params.id}`, {
        //   method: 'PUT',
        //   body: JSON.stringify(updatedData),
        // })

        // Redirect to shops list
        router.push('/shops')
    }

    const handleCancel = () => {
        router.push('/shops')
    }

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 p-6 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
                    <p className="mt-4 text-gray-600">Chargement...</p>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <div className="max-w-7xl mx-auto">
                <AddShopForm
                    shopId={params.id}
                    initialData={shopData}
                    onSubmit={handleSubmit}
                    onCancel={handleCancel}
                />
            </div>
        </div>
    )
}