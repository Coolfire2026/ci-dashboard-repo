'use client'

import { useState } from 'react'
import { Dashboard } from '@/components/Dashboard'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'

export default function Home() {
  return (
    <div className="min-h-screen bg-ikk-light flex flex-col">
      <Header />
      <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8 max-w-7xl w-full mx-auto">
        <Dashboard />
      </main>
      <Footer />
    </div>
  )
}
