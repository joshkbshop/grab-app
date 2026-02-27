import LoginPage from '@/lib/ui/authentication/login'
import AuthTemplate from '@/lib/ui/authentication/template'
import React from 'react'

export default function page() {
    return (
        <AuthTemplate>
            <LoginPage />
        </AuthTemplate>
    )
}
