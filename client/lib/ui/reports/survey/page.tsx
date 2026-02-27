'use client'

import { Button, Modal, QRCode, Space, Table, TableProps, Tag } from 'antd';
import { useEffect, useState } from 'react';
import { format } from 'date-fns'
import Link from 'next/link'
import { SearchProps } from 'antd/es/input';

//components


//lib & hooks
import useMounted from '@/lib/hooks/useMounted';
import Template from '@/lib/ui/template'
import { useGetSurvey } from '@/lib/hooks/form/survey/survey.query';
import { getAccessToken } from '@/lib/util/accessToken';
import SpinLoading from '@/lib/loading/loading';
import useSocket from '@/lib/hooks/useSocket';

interface TableRow {
    key: string
    survey_id: string
    survey_no: string
    status: string
    therapist_name: string
    customer_name: string
    branch_name: string,
    created_at: string
}

export default function SurveyPage() {

    const mounted = useMounted();
    const socket = useSocket()
    const [authorization] = useState<string | null>(getAccessToken)
    const [search, setSearch] = useState<string>("")
    const [orderBy, setOrderBy] = useState<string>("created_at");
    const [sortBy, setSortBy] = useState<string>("desc");
    const [limit, setLimit] = useState<number>(20)
    const [after, setAfter] = useState<string | null>(null)
    const [status, setStatus] = useState<string | undefined>("")
    const [date_start_time, set_date_start_time] = useState<string | undefined>("")
    const [date_end_time, set_date_end_time] = useState<string | undefined>("");
    const [cursorStack, setCursorStack] = useState<(string | null)[]>([null]);
    const [page, setPage] = useState<number>(1);
    const [viewqr, setViewQR] = useState<boolean>()

    const { data, isLoading, refetch } = useGetSurvey({
        limit,
        orderBy,
        sortBy,
        after,
        search,
        authorization,
        status,
        date_end_time,
        date_start_time
    })

    const onHandleViewQR = () => {
        setViewQR((prev) => !prev)
    }

    useEffect(() => {

        const handleUpdate = () => refetch()

        socket.on("survey:create", handleUpdate);
        socket.on("survey:update", handleUpdate)

        return () => {
            socket.off("surveyt:create", handleUpdate);
            socket.off("survey:update", handleUpdate)
        }
        
    }, [socket, refetch])

    const selectKeyToSetter: Record<
        string,
        (value: unknown, key?: string) => void
    > = {
        filtering_desc_asc: (value) => {
            const str =
                typeof value === "string"
                    ? value
                    : "created_at|desc";

            const [orderBy, sortBy] = str.split("|");

            setOrderBy(orderBy);
            setSortBy(sortBy);
            setAfter(null);
        },


        status: (value) => {
            setStatus(typeof value === "string" ? value : undefined);
            setAfter(null);
        },

        date_start_time: (value) => {
            set_date_start_time(
                typeof value === "string" ? value : undefined
            );
            setAfter(null);
        },

        date_end_time: (value) => {
            set_date_end_time(
                typeof value === "string" ? value : undefined
            );
            setAfter(null);
        },

        sortBy: (value) => {
            if (typeof value === "string") setSortBy(value);
        },

        orderBy: (value) => {
            if (typeof value === "string") setOrderBy(value);
        },

        limit: (value) => {
            const num =
                typeof value === "number"
                    ? value
                    : parseInt(String(value), 10);

            if (!isNaN(num)) {
                setLimit(num);
                setAfter(null);
            }
        },
    };


    const columns: TableProps<TableRow>["columns"] = [
        {
            title: "Survey No",
            dataIndex: "survey_no",
            key: "survey_no"
        },
        {
            title: "Customer Name",
            dataIndex: "customer_name",
            key: "customer_name"
        },
        {
            title: "Therapist Name",
            dataIndex: "therapist_name",
            key: "therapist_name"
        },
        {
            title: "Branch",
            dataIndex: "branch_name",
            key: "branch_name"
        },
        {
            title: "Status",
            dataIndex: "status",
            key: "status",
            render: (_, render) => (
                <Tag
                    color={render.status === "PENDING" ? "orange" : "green"}>
                    {render.status}
                </Tag>
            )
        },
        {
            title: "Date Created",
            dataIndex: "created_at",
            key: "created_at",
            render: (_, render) => (
                <span>{format(new Date(render.created_at), "MMMM dd, yyyy")}</span>
            )
        },
        {
            title: "Survey Link",
            dataIndex: "survey_link",
            key: "survey_link",
            render: (_, render) => (
                <>
                    <Space orientation="vertical">
                        {/* QR Modal */}
                        <Modal
                            centered
                            open={viewqr}
                            onCancel={onHandleViewQR}
                            footer={null}
                            styles={{
                                body: {
                                    display: "flex",
                                    justifyContent: "center",
                                    alignItems: "center",
                                    padding: "2rem",
                                }
                            }}
                        >
                            <Space orientation="vertical" align='center'>
                                <QRCode
                                    value={`http://localhost:3000/survey/${render.survey_no}`}
                                    size={250}
                                />
                                <span>or</span>
                                <Link target='_blank' style={{ color: "black", textDecoration: "1px solid underline" }} href={`http://localhost:3000/survey/${render.survey_no}`}>{`http://localhost:3000/survey/${render.survey_no}`}</Link>
                            </Space>
                        </Modal>

                        {/* Button */}
                        <Button
                            onClick={onHandleViewQR}
                            style={{
                                height: 40,
                                width: 80,
                                backgroundColor: "#305cde",
                                color: "#fff",
                                display: "flex",
                                justifyContent: "center",
                                alignItems: "center",
                            }}
                        >
                            View QR
                        </Button>
                    </Space>
                </>

            )
        },
        {
            title: "Action",
            dataIndex: "key",
            key: "action",
            render: (_, render) => {
                return (
                    <Link href={`/dashboard/reports/survey_report/${render.survey_no}`} >View</Link>
                )
            }
        }
    ]

    const handleSearch: SearchProps["onSearch"] = (value) => {
        setSearch(value)
        setAfter(null)
    }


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

    const handleSelectChange = (key: string, value: unknown) => {
        selectKeyToSetter[key]?.(value, key);
    };


    const tableData: TableRow[] = data?.data.edges.map(({ node: { branch, therapist, customer, survey_id, survey_no, status, created_at } }) => ({
        branch_name: branch.name,
        customer_name: `${customer.Profile.first_name} ${customer.Profile.last_name}`,
        therapist_name: `${therapist.Profile.first_name} ${therapist.Profile.last_name}`,
        status,
        created_at,
        survey_id,
        survey_no,
        key: survey_id
    })) ?? [];

    if (!mounted) {
        return (
            <SpinLoading />
        )
    }

    return (
        <Template
            onSearch={handleSearch}
            onSelectChange={handleSelectChange}
            selectFilter={[
                {
                    key: "filtering_desc_asc",
                    label: "Filtering & Sorting",
                    type: "select",
                    options: [
                        { label: "Latest: Date Created", key: "created_at_desc", value: "created_at|desc" },
                        { label: "Oldest: Date Created", key: "created_at_asc", value: "created_at|asc" }
                    ]
                },
                {
                    key: "status",
                    label: "Status",
                    type: "select",
                    options: [
                        { label: "PENDING", key: "PENDING", value: "PENDING" },
                        { label: "COMPLETED", key: "COMPLETED", value: "COMPLETED" }
                    ]
                },
                {
                    key: "date",
                    label: "time",
                    type: "timeRange",
                }
            ]}
        >

            <Table<TableRow>
                columns={columns}
                dataSource={tableData}
                loading={isLoading}
                onChange={handleTableChange}
                direction='rtl'
                scroll={{
                    x: true
                }}
                pagination={{
                    current: page,
                    pageSize: limit,
                    total: data?.data.totalCount ?? 0,
                    showSizeChanger: true,
                    pageSizeOptions: ["10", "20", "50"],
                }}
            />
        </Template>
    )
}
