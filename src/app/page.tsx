'use client'

import { LoginForm } from '@/components/auth/login-form'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const router = useRouter()

  useEffect(() => {
    // Cek apakah user sudah login
    if (localStorage.getItem('isLoggedIn') === 'true') {
      router.push('/dashboard')
    }
  }, [router])

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 p-4">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Absen PKL</h1>
          <p className="mt-2 text-gray-600 dark:text-gray-300">
            Sistem Absensi Praktik Kerja Lapangan
          </p>
        </div>
        <LoginForm />
      </div>
    </div>
  )
}