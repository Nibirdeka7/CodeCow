import LoginUi from '@/module/auth/components/loginUi'
import { requireUnAuth } from '@/module/auth/utils/auth-utils'
import React from 'react'

const LoginPage = async() => {
  await requireUnAuth();
  return (
    <div>
      <LoginUi/>
      {/* Add your login form or components here */}
    </div>
  )
}

export default LoginPage