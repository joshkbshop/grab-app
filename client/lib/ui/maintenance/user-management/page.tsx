'use client'

import { getAccessToken } from '@/lib/util/accessToken'
import React, { useEffect, useState } from 'react'
import Template from '../../template'
import { Button, Divider, message, Space, Table, TableProps, Tag } from 'antd'
import { PrimaryFont } from '@/lib/typography'
import { format } from 'date-fns'
import { useGetUsers } from '@/lib/hooks/form/user/user.query'
import { CheckCircleOutlined, CloseCircleOutlined, EyeOutlined, HomeOutlined, LockOutlined, MailOutlined, UserOutlined } from '@ant-design/icons'
import { useRouter } from 'next/navigation'
import useMounted from '@/lib/hooks/useMounted'
import { SearchProps } from 'antd/es/input'
import useFormHook from '@/lib/hooks/useFormHook'
import { RegisterSchema } from '@/lib/validation/user.validation'
import InputPropsHTML from '@/components/input'
import SelectRHF from '@/components/select'
import { SubmitHandler } from 'react-hook-form'
import { UserRegistrationFormField } from '@/lib/types'
import { useGetRole } from '@/lib/hooks/form/roles/role.query'
import useFormMutation from '@/lib/hooks/useMutation'
import SpinLoading from '@/lib/loading/loading'
import useSocket from '@/lib/hooks/useSocket'
interface TableRow {
    key: string
    user_id: string
    name: string
    email: string
    is_active: boolean
    role: string
    created_at: string
}

export default function UserManagementPage() {

    const mounted = useMounted()
    const router = useRouter()

    const socket = useSocket()

    const [authorization] = useState<string | null>(getAccessToken)
    const [search, setSearch] = useState<string>("")
    const [limit, setLimit] = useState<number>(20)
    const [after, setAfter] = useState<string | null>("")
    const [page, setPage] = useState<number>(1)
    const [sortBy, setSortBy] = useState<string>("desc")
    const [orderBy, setOrderBy] = useState<string>("created_at");
    const [active, setActive] = useState<boolean | null>(null);
    const [cursorStack, setCursorStack] = useState<(string | null)[]>([null]);
    const [date_start_time, set_date_start_time] = useState<string>("");
    const [date_end_time, set_schedule_end_time] = useState<string>("");
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
    const [role, setRole] = useState<string | null>("")


    const onHandleModalClose = () => {
        setIsModalOpen((prev) => !prev);
    }

    const { data, isLoading, refetch } = useGetUsers({
        limit, orderBy, sortBy, authorization, date_start_time,
        date_end_time, after, role, search, active
    })


    useEffect(() => {
        const handleUpadate = () => refetch();

        socket.on("user:creted", handleUpadate)
        socket.on("user:deleted", handleUpadate)


        return () => {

            socket.off("user:creted", handleUpadate)
            socket.off("user:deleted", handleUpadate)

        }
    }, [socket, refetch])

    const { data: RoleData } = useGetRole({
        limit,
        orderBy,
        sortBy,
        after,
        authorization,
        search
    })


    const selectKeyToSetter: Record<
        string,
        (value: unknown, key?: string) => void
    > = {
        filtering_desc_asc: (value) => {
            const str =
                typeof value === "string" ? value : "created_at|desc";

            const [orderBy, sortBy] = str.split("|");
            setOrderBy(orderBy);
            setSortBy(sortBy);
            setAfter(null);
        },

        sortBy: (value) => {
            if (typeof value === "string") setSortBy(value);
        },

        orderBy: (value) => {
            if (typeof value === "string") setOrderBy(value);
        },

        limit: (value) => {
            const num = Number(value);
            if (!Number.isNaN(num)) setLimit(num);
        },

        role: (value) => {
            const str = typeof value === "string" ? value : "";
            setRole(str);
            setAfter(null);

        },
        active: (value) => {
            if (typeof value !== "string" || value.trim() === "") {
                setActive(null);
                setAfter(null);
                return;
            }

            const parts = value.split("|").map(v => v.trim());

            if (parts.length !== 2) {
                setActive(null);
                setAfter(null);
                return;
            }

            const bool = parts[1];

            if (bool === "true") setActive(true);
            else if (bool === "false") setActive(false);
            else setActive(null);

            setAfter(null);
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
    };
    const handleSelectChange = (key: string, value: unknown) => {
        selectKeyToSetter[key]?.(value, key);
    };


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
    const handleView = (record: TableRow) => {
        router.push(`/dashboard/maintenance/user-management/${record.user_id}`);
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
            title: "Role",
            dataIndex: "role",
            key: "role",
        },
        {
            title: "Date created",
            dataIndex: "created_at",
            key: "created_at",
            render: (_, render) => (
                <span className={PrimaryFont.className}>{format(new Date(render.created_at), "MMMM dd, yyyy hh:mm a")}</span>
            )
        },
        {
            title: "Status",
            dataIndex: "is_active",
            key: "is_active",
            render: (is_active: boolean) => (
                <Tag
                    icon={is_active ? <CheckCircleOutlined /> : <CloseCircleOutlined />}
                    color={is_active ? "green" : "red"}
                >
                    {is_active ? "Active" : "Deactivated"}
                </Tag>
            ),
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
    ]


    const tableData: TableRow[] =
        data?.data.edges.map((edges) => ({
            key: edges.node.user_id,
            user_id: edges.node.user_id,
            email: edges.node.email,
            role: edges.node.Role.name,
            is_active: edges.node.is_active,
            name: `${edges.node.Profile.first_name} ${edges.node.Profile.last_name}`,
            created_at: String(edges.node.created_at)
        })) ?? []


    const { control, handleSubmit, register, errors } = useFormHook({
        schema: RegisterSchema,
        defaultValues: {
            first_name: "",
            last_name: "",
            email: "",
            password: "",
            address_line_1: "",
            address_line_2: "",
            city: "",
            province: "",
            zip_code: "",
            gender: "",
            phone: "",
            role_id: "",

        }
    })


    const mutation = useFormMutation<UserRegistrationFormField>({
        key: ["CreateUser"],
        method: "POST",
        url: "users/createUser",
    })

    const onHandleUserSubmit: SubmitHandler<UserRegistrationFormField> = (data) => {
        mutation.mutate({
            first_name: data.first_name,
            last_name: data.last_name,
            email: data.email,
            password: data.password,
            address_line_1: data.address_line_1,
            address_line_2: data.address_line_2,
            city: data.city,
            province: data.province,
            zip_code: data.zip_code,
            gender: data.gender,
            phone: data.phone,
            role_id: data.role_id
        }, {
            onSuccess: () => message.success("User created successfully"),
            onError: () => message.error("Failed to create user"),
        })
    }

    if (!mounted || isLoading) {
        return (
            <SpinLoading />
        );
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
                    key: "active",
                    label: "Active",
                    type: "select",
                    options: [
                        { label: "All", key: "all", value: "" },
                        { label: "Active", key: "active", value: "is_active|true" },
                        { label: "Deactivated", key: "deactivated", value: "is_active|false" },
                    ],
                },
                {
                    key: "role",
                    label: "Role",
                    type: "select",
                    options: [
                        { label: "Administrator", key: "administrator", value: "Administrator" },
                        { label: "Human Resource", key: "human-resource", value: "Human Resource" },
                        { label: "Receptionist", key: "receptionist", value: "Receptionist" },
                        { label: "Client", key: "client", value: "Client" },
                        { label: "Therapist", key: "therapist", value: "Therapist" },
                    ]
                },
                {
                    key: "date",
                    label: "Active",
                    type: "timeRange",

                },
            ]}
            modalTitle='ADD NEW USER'
            isModalOpen={isModalOpen}
            onHandleAddNew={onHandleModalClose}
            handleSubmit={handleSubmit}
            onHandleSubmit={onHandleUserSubmit}
            modalHeight={500}
            modalChildren={
                <>
                    <h2 className={PrimaryFont.className} style={{ height: 45, display: "flex", alignItems: "center" }}>Personal Information</h2>
                    <Divider style={{ margin: 0 }} />
                    <InputPropsHTML
                        label="First Name"
                        name="first_name"
                        register={register}
                        error={errors.first_name}
                        isRequired
                        prefix={<UserOutlined />}
                    />
                    <InputPropsHTML
                        label="Last Name"
                        name="last_name"
                        register={register}
                        error={errors.last_name}
                        isRequired
                        prefix={<UserOutlined />}
                    />
                    <InputPropsHTML
                        label="Email Address"
                        name="email"
                        register={register}
                        error={errors.email}
                        isRequired
                        prefix={<MailOutlined />}
                    />
                    <InputPropsHTML
                        label="Password"
                        name="password"
                        register={register}
                        error={errors.password}
                        type='password'
                        isRequired
                        prefix={<LockOutlined />}
                    />
                    <InputPropsHTML
                        label="Phone Number"
                        name="phone"
                        register={register}
                        error={errors.phone}
                        isRequired
                        prefix={<HomeOutlined />}
                    />
                    <SelectRHF
                        label="Gender"
                        name="gender"
                        control={control}
                        error={errors.gender}
                        isRequired
                        options={[
                            { label: "Male", value: "MALE" },
                            { label: "Female", value: "FEMALE" },
                            { label: "Prefer not to say", value: "-" },
                        ]}
                    />
                    <SelectRHF
                        label="Role"
                        name="role_id"
                        control={control}
                        error={errors.role_id}
                        isRequired
                        options={
                            RoleData?.data.edges.map(({ node: { name, role_id } }) => ({
                                label: name,
                                value: role_id
                            }))
                            ?? []
                        }
                    />
                    <h2 className={PrimaryFont.className} style={{ height: 80, display: "flex", alignItems: "center" }}>Address</h2>
                    <Divider style={{ margin: 0 }} />
                    <InputPropsHTML
                        label="Address Line 1"
                        name="address_line_1"
                        register={register}
                        error={errors.address_line_1}
                        isRequired
                        prefix={<HomeOutlined />}
                    />
                    <InputPropsHTML
                        label="Address Line 2"
                        name="address_line_2"
                        register={register}
                        error={errors.address_line_2}
                        isRequired={false}
                        prefix={<HomeOutlined />}
                    />
                    <InputPropsHTML
                        label="City"
                        name="city"
                        register={register}
                        error={errors.city}
                        isRequired
                        prefix={<HomeOutlined />}
                    />
                    <InputPropsHTML
                        label="Province"
                        name="province"
                        register={register}
                        error={errors.province}
                        isRequired
                        prefix={<HomeOutlined />}
                    />
                    <InputPropsHTML
                        label="Zipcode"
                        name="zip_code"
                        register={register}
                        error={errors.zip_code}
                        isRequired
                        prefix={<HomeOutlined />}
                    />
                </>
            }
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
    )
}
