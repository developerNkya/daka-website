import { useEffect, useState } from 'react'
import { supabase } from '../../lib/backend'

export type AdminAccess = 'checking' | 'signed-out' | 'denied' | 'unavailable' | 'allowed'

export function useAdminAccess() {
  const [access, setAccess] = useState<AdminAccess>(supabase ? 'checking' : 'unavailable')
  useEffect(() => {
    const client = supabase
    if (!client) return
    let active = true
    let generation = 0
    const { data: subscription } = client.auth.onAuthStateChange((_event, session) => {
      const current = ++generation
      if (!session) {
        setAccess('signed-out')
        return
      }
      // Run Auth and database requests outside the Auth client's event lock.
      setTimeout(() => {
        if (!active || current !== generation) return
        void Promise.all([client.auth.getUser(), client.rpc('is_daka_admin')]).then(([user, role]) => {
          if (!active || current !== generation) return
          setAccess(!user.data.user ? 'signed-out' : role.error ? 'unavailable' : role.data === true ? 'allowed' : 'denied')
        }).catch(() => { if (active && current === generation) setAccess('unavailable') })
      }, 0)
    })
    return () => { active = false; subscription.subscription.unsubscribe() }
  }, [])
  return access
}
