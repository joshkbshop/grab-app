
import Headers from '@/lib/ui/layout/header'
import Sidebar from '@/lib/ui/layout/sidebar'
import { Layout } from 'antd'
import { Content } from 'antd/es/layout/layout'
import { ReactNode } from 'react'


interface Props {
    children: ReactNode
}

export default function DashboardLayout({ children }: Props) {
    return (
        <Layout style={{ height: "100vh", }}>
            <Sidebar />
            <Layout style={{ background: "#f5f5f5", overflow: "auto" }}>
                <Headers />
                <Content
                    style={{
                        background: "#fff",
                        borderRadius: 5,
                        overflowY: "auto",
                        scrollBehavior: "smooth",
                        scrollbarWidth: "none",
                        all: "revert"

                    }}
                >
                    {children}
                </Content>
            </Layout>

        </Layout>
    )
}
