import ForgotPassword from '@/lib/ui/authentication/forgot_password'
import AuthTemplate from '@/lib/ui/authentication/template'
import React from 'react'

export default function Page() {
    return (
        <AuthTemplate>
            <ForgotPassword />
        </AuthTemplate>
    )
}
