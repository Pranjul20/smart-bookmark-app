'use client'

import { signInWithGoogle } from '@/utils/supabase/actions'
import React from 'react'

const AuthForm = () => {
  return (
    <div>
        <form>
            <button className="btn" formAction = {signInWithGoogle}>
                Sign in with Google
            </button>
        </form>
    </div>
  )
}

export default AuthForm