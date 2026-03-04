'use client'

import { useEffect, useState } from 'react'

export function ClientLayout({ children }: { children: React.ReactNode }) {
  const [isOnline, setIsOnline] = useState(true)

  useEffect(() => {
    // Unregister all service workers to clear cache and force fresh content
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.getRegistrations().then((registrations) => {
        registrations.forEach((registration) => {
          registration.unregister()
        })
      })
    }

    // Handle online/offline events
    window.addEventListener('online', () => setIsOnline(true))
    window.addEventListener('offline', () => setIsOnline(false))

    // Handle install prompt
    let _deferredPrompt: Record<string, unknown>
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault()
      _deferredPrompt = e as unknown as Record<string, unknown>
    })

    window.addEventListener('appinstalled', () => {
      // PWA was installed
    })

    return () => {
      window.removeEventListener('online', () => setIsOnline(true))
      window.removeEventListener('offline', () => setIsOnline(false))
    }
  }, [])

  return (
    <>
      {!isOnline && (
        <div className="bg-yellow-50 border-b border-yellow-200 px-4 py-3 text-sm text-yellow-800">
          ⚠️ Sie sind derzeit offline. Einige Funktionen sind möglicherweise eingeschränkt.
        </div>
      )}
      {children}
    </>
  )
}
