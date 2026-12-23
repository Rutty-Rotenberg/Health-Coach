import { LogOut } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { signOut } from './authService'

export function SignOutButton({ className }: { className?: string }) {
  const [status, setStatus] = useState<'idle' | 'pending' | 'failed'>('idle')

  async function handleClick() {
    setStatus('pending')
    try {
      await signOut()
    } catch (error) {
      console.error('Sign out failed', error)
      setStatus('failed')
    }
  }

  return (
    <div className={className}>
      <Button variant="ghost" onClick={handleClick} disabled={status === 'pending'}>
        <LogOut aria-hidden className="size-5" />
        יציאה מהמערכת
      </Button>
      {status === 'failed' && (
        <p role="alert" className="text-sm text-danger">
          היציאה לא הצליחה. אפשר לנסות שוב.
        </p>
      )}
    </div>
  )
}
