import { Alert } from 'antd'
import { useEffect, useState } from 'react'

export const OfflineBanner = () => {
  const [isOnline, setIsOnline] = useState(navigator.onLine)

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true)
    }
    const handleOffline = () => {
      setIsOnline(false)
    }

    window.addEventListener("online", handleOnline)
    window.addEventListener("offline", handleOffline)

    return () => {
      window.removeEventListener("online", handleOnline)
      window.removeEventListener("offline", handleOffline)
    }
  }, [])

  if (isOnline) {
    return null
  }

  return (
    <div className="fixed inset-0 z-10">
      <div className="relative w-full h-full">
        <div className="absolute inset-0 w-full h-full bg-ntrl-300/80 grid place-items-center">
          <Alert message="You're offline" type="error" />
        </div>
      </div>
    </div>
  )
}
