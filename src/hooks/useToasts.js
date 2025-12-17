import React, { createContext, useContext, useMemo, useState, useCallback } from 'react'

const ToastsContext = createContext(null)

export function ToastsProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const addToast = useCallback(({ message, duration = 5000, actionLabel, action }) => {
    const id = String(Date.now()) + Math.random().toString(36).slice(2, 6)
    const toast = { id, message, actionLabel, action }
    setToasts((t) => [toast, ...t])

    if (duration > 0) {
      setTimeout(() => {
        setToasts((t) => t.filter((x) => x.id !== id))
      }, duration)
    }

    return id
  }, [])

  const removeToast = useCallback((id) => {
    setToasts((t) => t.filter((x) => x.id !== id))
  }, [])

  const value = useMemo(() => ({ toasts, addToast, removeToast }), [toasts, addToast, removeToast])

  // Avoid JSX in a .js module to keep Vite import-analysis happy
  return React.createElement(ToastsContext.Provider, { value }, children)
}

export function useToasts() {
  const ctx = useContext(ToastsContext)
  if (!ctx) throw new Error('useToasts must be used within ToastsProvider')
  return ctx
}
