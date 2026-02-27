"use client"
import React, { ReactNode } from 'react'
import { ConfigProvider } from 'antd'

interface Props {
    children: ReactNode
}

export default function AntConfigProvider({ children }: Props) {
    return (
        <ConfigProvider>
            {children}
        </ConfigProvider>
    )
}
