import React from 'react'
import styles from './Toasts.module.css'
import { useToasts } from '../hooks/useToasts'

export default function Toasts() {
  const { toasts, removeToast } = useToasts()

  return (
    <div className={styles.container} aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className={styles.toast} role="status">
          <div>
            <div className={styles.msg}>{t.message}</div>
            {t.actionLabel && <div className={styles.small}>{t.actionLabel}</div>}
          </div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            {t.actionLabel && (
              <button className={styles.action} onClick={() => { t.action && t.action(); removeToast(t.id) }}>{t.actionLabel}</button>
            )}
            <button className={styles.small} onClick={() => removeToast(t.id)}>✕</button>
          </div>
        </div>
      ))}
    </div>
  )
}
