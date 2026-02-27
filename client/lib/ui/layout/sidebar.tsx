"use client"

import { Menu, MenuProps, Spin } from 'antd'
import Sider from 'antd/es/layout/Sider'
import {
    ContainerOutlined,
    ControlOutlined,
    DesktopOutlined,
    FileTextOutlined,
    PieChartOutlined,
    ProductOutlined,
    SettingOutlined
} from '@ant-design/icons'
import Link from 'next/link'
import store from 'store2'
import { useEffect, useState } from 'react'
import cookies from 'cookies-next'
import Image from 'next/image'


//lib & hook
import useFormQuery from '@/lib/hooks/useQuery'
import { CategoryData } from '@/lib/interface/result'
import { PrimaryFont } from '@/lib/typography'

interface MyMenuItem {
    key: string;
    label?: React.ReactNode;
    icon?: React.ReactNode;
    permission?: string;
    children?: MyMenuItem[];
}

type AntMenuItem = Required<MenuProps>["items"][number]

const filterMenu = (menu: MyMenuItem[], userPerms: string[]): MyMenuItem[] => {
    return menu
        .map(item => {
            const hasPerm = !item.permission || userPerms.includes(item.permission);
            const filteredChildren = item.children ? filterMenu(item.children, userPerms) : [];

            if (hasPerm || filteredChildren.length > 0) {
                return {
                    ...item,
                    children: filteredChildren.length > 0 ? filteredChildren : undefined,
                };
            }

            return null;
        })
        .filter(Boolean) as MyMenuItem[];
};

export default function Sidebar() {
    const [userPermissions, setUserPermissions] = useState<string[]>([])

    const authorization = cookies.getCookie("access_token")

    useEffect(() => {
        const localData = store.get("data")
        const perms: string[] = localData?.Settings?.settings || []
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setUserPermissions(perms)
    }, [])

    const { data, isLoading } = useFormQuery<CategoryData>({
        key: ["Category"],
        enabled: userPermissions.length > 0,
        url: "maintenance/category/getAllCategories",
        headers: {
            "x-api-version": process.env.NEXT_PUBLIC_X_API_VERSION,
            "x-api-key": process.env.NEXT_PUBLIC_X_API_KEY,
            "Authorization": `Bearer ${authorization}`,
        },
        params: {
            sortBy: "desc",
            limit: 10,
            orderBy: "created_at",
        },
    });

    const hasUserPermission = (perm?: string) => !perm || userPermissions.includes(perm);

    const rawMenu: MyMenuItem[] = [
        { key: "1", permission: "read.overview", icon: <PieChartOutlined style={{ fontSize: "18px" }} />, label: <Link href="/dashboard/overview">Overview</Link> },
        { key: "2", permission: "read.booking", icon: <DesktopOutlined style={{ fontSize: "18px" }} />, label: <Link href="/dashboard/booking">Booking</Link> },
        { key: "3", permission: "read.applications", icon: <ContainerOutlined style={{ fontSize: "18px" }} />, label: <Link href="/dashboard/applications">Applications</Link> },
        { key: "4", permission: "read.products", icon: <ProductOutlined style={{ fontSize: "18px" }} />, label: <Link href="/dashboard/products">Products</Link> },
        hasUserPermission("read.reports") && {
            key: "sub1",
            label: "Reports",
            permission: "read.reports",
            icon: <FileTextOutlined style={{ fontSize: "18px" }} />,
            children: [
                hasUserPermission("read.analytics_report") && { key: "5", permission: "read.analytics_report", label: <Link href="/dashboard/reports/analytics_report">Analytics Report</Link> },
                hasUserPermission("read.sales_report") && { key: "6", permission: "read.sales_report", label: <Link href="/dashboard/reports/sales_report">Sales Report</Link> },
                { key: "7", permissoin: "read.survey.report", label: <Link href="/dashboard/reports/survey_report">Survey Report</Link> }
            ]
        },
        {
            key: "sub2",
            label: "Maintenance",
            permission: "read.maintenance",
            icon: <ControlOutlined style={{ fontSize: "18px" }} />,
            children: [
                hasUserPermission("read.user_management") &&
                {
                    key: "8", permission: "read.user_management", label: <Link href="/dashboard/maintenance/user-management">User Management</Link>,
                },
                hasUserPermission("read.branches") &&
                { key: "9", permission: "read.branches", label: <Link href="/dashboard/maintenance/branches">Branches</Link> },
                hasUserPermission("read.roles_permission") &&
                { key: "10", permission: "read.roles_permission", label: <Link href="/dashboard/maintenance/roles">Roles & Permission</Link> },
                hasUserPermission("read.service") && data?.data.edges.length ?
                    {
                        key: "services",
                        label: "Services",
                        permission: "read.service",
                        children: data?.data.edges.map(({ node }) => ({
                            key: node.category_id,
                            label: <Link href={`/dashboard/maintenance/services/${node.slug}`}>{node.name}</Link>
                        })),
                    } : undefined
            ].filter(Boolean) as MyMenuItem[]
        },
        { key: "11", icon: <SettingOutlined style={{ fontSize: "18px" }} />, label: <Link href="/dashboard/settings">Settings</Link> },
    ].filter(Boolean) as MyMenuItem[];

    const filteredRawMenu = filterMenu(rawMenu, userPermissions);
    const convertToAntd = (menu: MyMenuItem[]): AntMenuItem[] =>
        menu.map(item => ({ key: item.key, icon: item.icon, label: item.label, children: item.children ? convertToAntd(item.children) : undefined }))

    const menuItems: AntMenuItem[] = convertToAntd(filteredRawMenu);

    return (
        <Sider
            breakpoint="lg"
            collapsedWidth="0"
            width={300}
            style={{
                position: "relative",
                height: "100vh",
                borderRight: "1px solid #f0f0f0",
                backgroundColor: "#fff",
            }}
        >
            <div style={{ padding: "2rem 18px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                {/* <Image src={"/logo.png"} alt="" height={125} width={220} /> */}
                <h2 style={{ fontSize: "1.5rem", textAlign: "center" }} className={PrimaryFont.className}>Asian Grab Massage</h2>
            </div>

            <div style={{ flex: 1, overflowY: "auto", backgroundColor: "#fff" }}>
                <Menu
                    defaultSelectedKeys={['1']}
                    defaultOpenKeys={["sub1", "sub2"]}
                    mode="inline"
                    theme="light"
                    items={menuItems}
                    className="custom-menu"
                    style={{ border: "none", fontSize: 16, background: "#fff" }}


                />
            </div>
        </Sider>
    )
}
