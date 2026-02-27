"use client";

import React, { useEffect, useState } from "react";
import {
    Button,
    Flex,
    Space,
    Spin,
    Table,
    TableProps,
    Tag,
} from "antd";
import { EyeOutlined } from "@ant-design/icons";
import { useRouter } from "next/navigation";
import { format } from 'date-fns'
import { SearchProps } from "antd/es/input";


// component


//lib & hook
import useMounted from "@/lib/hooks/useMounted";
import Template from "../template";
import { useGetApplications } from "@/lib/hooks/form/applications/application.query";
import { PrimaryFont } from "@/lib/typography";
import { getAccessToken } from "@/lib/util/accessToken";
import useSocket from "@/lib/hooks/useSocket";

interface TableRow {
    key: string;
    application_id: string;
    name: string;
    email: string;
    status: string;
    created_at: string
}

export default function ApplicationPage() {
    const mounted = useMounted();
    const router = useRouter();

    const socket = useSocket();
    const [authorization] = useState<string | null>(getAccessToken);
    const [search, setSearch] = useState<string>("")
    const [sortBy, setSortBy] = useState<string>("desc");
    const [orderBy, setOrderBy] = useState<string>("created_at");
    const [status, setStatus] = useState<string>("");
    const [after, setAfter] = useState<string | null>("")
    const [page, setPage] = useState<number>(1);
    const [limit, setLimit] = useState<number>(20);
    const [date_start_time, set_date_start_time] = useState<string>("");
    const [date_end_time, set_schedule_end_time] = useState<string>("");
    const [cursorStack, setCursorStack] = useState<(string | null)[]>([null]);
    const { data, isLoading, refetch } = useGetApplications({
        status, after,
        limit,
        sortBy,
        orderBy,
        authorization,
        date_start_time,
        date_end_time,
        search
    });

    const handleTableChange: TableProps<TableRow>["onChange"] = (pagination) => {
        const nextPage = pagination.current ?? 1;

        if (nextPage > page) {
            const endCursor = data?.data.pageInfo?.endCursor ?? null;
            setCursorStack(prev => [...prev, endCursor]);
            setAfter(endCursor);
        }

        if (nextPage < page) {
            const prevCursor = cursorStack[nextPage - 1] ?? null;
            setCursorStack(prev => prev.slice(0, nextPage));
            setAfter(prevCursor);
        }

        setPage(nextPage);
        setLimit(pagination.pageSize ?? 20);
    };


    useEffect(() => {
        const handleUpdate = () => refetch();

        socket.on("application:create", handleUpdate);
        socket.on("application:update", handleUpdate);
        socket.on("application:remakrs", handleUpdate)

        return () => {
            socket.off("application:create", handleUpdate)
            socket.off("application:update", handleUpdate)
            socket.off("application:remarks", handleUpdate)
        }
    }, [socket, refetch])


    const handleView = (record: TableRow) => {
        router.push(`/dashboard/applications/${record.application_id}`);
    };


    const columns: TableProps<TableRow>["columns"] = [
        {
            title: "Name",
            dataIndex: "name",
            key: "name",
        },
        {
            title: "Email Address",
            dataIndex: "email",
            key: "email",
        },
        {
            title: "Status",
            key: "status",
            render: (_, record) => {
                let color = "";
                switch (record.status) {
                    case "PENDING":
                        color = "orange";
                        break;
                    case "APPROVED":
                        color = "green";
                        break;
                    case "REVIEWED":
                        color = "blue";
                        break;
                    case "REJECTED":
                        color = "red";
                        break;
                    default:
                        color = "default";
                }
                return <Tag color={color}>{record.status}</Tag>;
            },
        },
        {
            title: "Date Applied",
            dataIndex: "date_applied",
            key: "date_applied",
            render: (_, render) => (
                <span className={PrimaryFont.className}>{format(new Date(render.created_at), "MMMM dd, yyyy hh:mm a")}</span>
            )
        },
        {
            title: "Actions",
            key: "actions",
            render: (_, record) => (
                <Space>
                    <Button
                        type="link"
                        icon={<EyeOutlined />}
                        onClick={() => handleView(record)}
                    >
                        View
                    </Button>
                </Space>
            ),
        },

    ];
    const selectKeyToSetter: Record<string, (value: unknown, key?: string) => void> = {
        filtering_desc_asc: (value, key) => {
            const str = typeof value === "string" ? value : "created_at|desc";
            const [orderBy, sortBy] = str.split("|");
            setOrderBy(orderBy);
            setSortBy(sortBy);
            setAfter(null);
        },
        status: (value) => {
            if (typeof value === "string") {
                setStatus(value);
                setAfter(null);
            }
        },
        date_start_time: (value) => {
            if (typeof value === "string") {
                set_date_start_time(value);
                setAfter(null);
            }
        },
        date_end_time: (value) => {
            if (typeof value === "string") {
                set_schedule_end_time(value);
                setAfter(null);
            }
        },
        sortBy: (value) => {
            if (typeof value === "string") setSortBy(value)
        },
        orderBy: (value) => {
            if (typeof value === "string") setOrderBy(value)
        },
        limit: (value) => {
            const num = typeof value === "number" ? value : parseInt(String(value), 10)

            if (!isNaN(num)) setLimit(num)
        },
    };
    const handleSelectChange = (key: string, value: unknown) => {
        selectKeyToSetter[key]?.(value, key);
    };


    const handleSearch: SearchProps["onSearch"] = (value) => {
        setSearch(value)
        setAfter(null)
    }


    const tableData: TableRow[] =
        data?.data.edges.map((edge) => ({
            key: edge.node.application_id,
            application_id: edge.node.application_id,
            name: `${edge.node.first_name} ${edge.node.last_name}`,
            email: edge.node.email,
            status: edge.node.status,
            created_at: String(edge.node.created_at),
        })) ?? [];

    if (!mounted) return null

    return (
        <Template
            onSearch={handleSearch}
            onSelectChange={handleSelectChange}
            csv={{
                data: data?.data.edges.map(({ node }) => ({
                    email: node.email,
                    name: `${node.first_name} ${node.last_name}`,
                    phone: node.phone,
                    gender: node.gender,
                    address_line_1: node.address_line1,
                    address_line_2: node.address_line2,
                    province: node.province,
                    city: node.city,
                    zip_code: node.zip_code,
                    status: node.status,
                    remarks: node.remarks,
                    created_at: format(new Date(node.created_at as string), "MMMM dd, yyyy"),
                })) ?? [],
                headers: [
                    { key: "email", label: "Email Address" },
                    { key: "name", label: "Name" },
                    { key: "phone", label: "phone" },
                    { key: "gender", label: "gender" },
                    { key: "address_line_1", label: "Address Line 1" },
                    { key: "address_line_2", label: "Address Line 2" },
                    { key: "province", label: "Province/State" },
                    { key: "city", label: "City" },
                    { key: "zip_code", label: "Zip Code" },
                    { key: "status", label: "Status" },
                    { key: "remarks", label: "remarks" },
                    { key: "created_at", label: "Date Applied" }
                ],
                filename: `applicants-${new Date().toLocaleTimeString()}`
            }}
            selectFilter={[
                {
                    key: "filtering_desc_asc",
                    label: "Filtering & Sorting",
                    type: "select",
                    options: [
                        { label: "A-Z: First name", key: "name_asc", value: "first_name|asc" },
                        { label: "Z-A: First name", key: "name_desc", value: "first_name|desc" },
                        { label: "Latest: Date Applied", key: "created_at_desc", value: "created_at|desc" },
                        { label: "Oldest: Date Applied", key: "created_at_asc", value: "created_at|asc" }
                    ]
                },
                {
                    key: "status",
                    label: "Booking Status",
                    type: "select",
                    options: [
                        { label: "PENDING", key: "PENDING", value: "PENDING" },
                        { label: "APPROVED", key: "APPROVED", value: "APPROVED" },
                        { label: "REJECTED", key: "REJECTED", value: "REJECTED" }
                    ]
                },
                {
                    key: "date",
                    label: "Start Date - End Date",
                    type: "timeRange",
                }
            ]}
        >
            <Table<TableRow>
                columns={columns}
                dataSource={tableData}
                loading={isLoading}
                onChange={handleTableChange}
                pagination={{
                    current: page,
                    pageSize: limit,
                    total: data?.data.totalCount ?? 0,
                    showSizeChanger: true,
                    pageSizeOptions: ["10", "20", "50"],
                }}
            />
        </Template>
    );
}
