"use client";


import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { TbTrash } from "react-icons/tb";
import { Avatar, Badge, Button, Card, Col, message, Modal, Row, Space, Tabs, Tag, Typography } from "antd";
import { SubmitHandler } from "react-hook-form";
import { CalendarOutlined, CheckCircleOutlined, ClockCircleOutlined, CloseCircleOutlined, DesktopOutlined, EnvironmentOutlined, ExclamationCircleOutlined, MobileOutlined, SyncOutlined, TabletOutlined, UserOutlined } from "@ant-design/icons";
import { format } from "date-fns";

const { Title, Text } = Typography

//component
import ModalForm from "@/components/modal";
import SelectRHF from "@/components/select";

//lib && hook
import useMounted from "@/lib/hooks/useMounted";
import useFormMutation from "@/lib/hooks/useMutation";
import { useGetUserById } from "@/lib/hooks/form/user/user.query";
import { PrimaryFont } from "@/lib/typography";
import { getAccessToken } from "@/lib/util/accessToken";
import useFormHook from "@/lib/hooks/useFormHook";
import { UserDeleteSchema } from "@/lib/validation/user.validation";
import { UserActivationFormField } from "@/lib/types";
import SpinLoading from "@/lib/loading/loading";
import NoData from "../../nodata";
import useSocket from "@/lib/hooks/useSocket";
import { useGetBooking } from "@/lib/hooks/form/booking/booking.query";


const sampleBookings = [
    {
        booking_id: '1',
        booking_reference: 'BK-2024-001',
        service_name: 'Premium Spa Package',
        location: 'Downtown Wellness Center',
        booking_date: '2024-01-15T10:00:00',
        duration: '2 hours',
        status: 'completed',
        amount: 150.00,
        therapist: 'Jane Smith'
    },
    {
        booking_id: '2',
        booking_reference: 'BK-2024-002',
        service_name: 'Swedish Massage',
        location: 'Eastside Spa',
        booking_date: '2024-01-20T14:30:00',
        duration: '1 hour',
        status: 'confirmed',
        amount: 85.00,
        therapist: 'John Doe'
    },
    {
        booking_id: '3',
        booking_reference: 'BK-2024-003',
        service_name: 'Deep Tissue Massage',
        location: 'Downtown Wellness Center',
        booking_date: '2024-01-10T09:00:00',
        duration: '90 minutes',
        status: 'cancelled',
        amount: 120.00,
        therapist: 'Sarah Johnson'
    },
    {
        booking_id: '4',
        booking_reference: 'BK-2024-004',
        service_name: 'Aromatherapy Session',
        location: 'Wellness Hub',
        booking_date: '2024-01-25T16:00:00',
        duration: '1 hour',
        status: 'pending',
        amount: 95.00,
        therapist: 'Mike Wilson'
    }
];

const getStatusConfig = (status: string) => {
    const configs = {
        completed: {
            color: 'success',
            icon: <CheckCircleOutlined />,
            text: 'Completed'
        },
        confirmed: {
            color: 'processing',
            icon: <SyncOutlined spin />,
            text: 'Confirmed'
        },
        cancelled: {
            color: 'error',
            icon: <CloseCircleOutlined />,
            text: 'Cancelled'
        },
        pending: {
            color: 'warning',
            icon: <ExclamationCircleOutlined />,
            text: 'Pending'
        }
    };
    return configs[status as keyof typeof configs] || configs.pending;
};


export default function UserByPage() {

    const { id } = useParams()
    const router = useRouter()
    const mounted = useMounted()
    const socket = useSocket();
    const [windowWidth, setWindowWidth] = useState(typeof window !== "undefined" ? window.innerWidth : 1024);
    const [authorization] = useState<string | null>(getAccessToken);
    const [toggle, setToggle] = useState<boolean>(false)

    useEffect(() => {
        const handleResize = () => setWindowWidth(window.innerWidth);
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, [windowWidth]);

    const getDeviceIcon = (deviceType: string) => {
        const iconProps = { style: { fontSize: '24px' } };
        switch (deviceType?.toLowerCase()) {
            case 'mobile':
                return <MobileOutlined {...iconProps} />;
            case 'tablet':
                return <TabletOutlined {...iconProps} />;
            default:
                return <DesktopOutlined {...iconProps} />;
        }
    };


    const { data, isLoading, refetch } = useGetUserById({
        authorization,
        user_id: id as string
    })

    const { data: BookingData } = useGetBooking({
        limit: 50,
        orderBy: "created_at",
        sortBy: "desc",
        authorization,
        user_id: id as string
    })


    useEffect(() => {
        const handleUpdate = () => refetch()

        socket.on("user:activated", handleUpdate)

        return () => {
            socket.off("user:activated", handleUpdate)
        }
    }, [socket, refetch])

    const onHandleToggle = () => {
        setToggle((prev) => !prev)
    }


    const { control, errors, handleSubmit } = useFormHook({
        schema: UserDeleteSchema,
        defaultValues: {
            status: data?.data.is_active as boolean
        }
    })


    const UserActivtaionMutaiton = useFormMutation<UserActivationFormField>({
        key: ["UserActivation", id],
        method: "PATCH",
        url: `users/updateStatus/${id}`,
        headers: {
            "x-api-version": process.env.NEXT_PUBLIC_X_API_VERSION,
            "x-api-key": process.env.NEXT_PUBLIC_X_API_KEY,
            Authorization: `Bearer ${authorization}`,
        }
    })

    const onHandleSubmit: SubmitHandler<UserActivationFormField> = (data) => {
        UserActivtaionMutaiton.mutate({
            status: false
        }, {
            onSuccess: () => {
                message.success("Successfully updated");
            },
            onError: (err) => {
                message.error("Failed to update, there is something wrong")
                console.log(err)
            }
        })
    }

    const UserDeleteMutation = useFormMutation({
        key: ["UserDelete", id, data?.data.is_active],
        method: "PATCH",
        url: `users/update/${id}`,
        headers: {
            "x-api-version": process.env.NEXT_PUBLIC_X_API_VERSION,
            "x-api-key": process.env.NEXT_PUBLIC_X_API_KEY,
            Authorization: `Bearer ${authorization}`,
        }
    })


    const onHandleDeleteUser = async () => {
        UserDeleteMutation.mutate({
            id: id as string,
        }, {
            onSuccess: () => {
                message.success("User deleted successfully.")
                router.push("/dashboard/maintenance/user-management")
            },
            onError: () => {
                message.error("Failed to delete user.")
            }
        })
    }

    const toggleModal = () => {
        Modal.confirm({
            title: "Confirm Deletion",
            content: "Are you sure you want to delete this user? This action cannot be undone.",
            okText: "Delete",
            centered: true,
            onOk: onHandleDeleteUser,
            okType: "danger",
            cancelText: "Cancel",
            styles: {
                container: {
                    width: windowWidth <= 768 ? "auto" : 500
                },
                body: {
                    padding: 0,
                    width: "auto"
                }
            }
        })
    };



    if (!mounted || isLoading) {
        return (
            <SpinLoading />
        );
    }


    return (
        <div
            style={{
                padding: windowWidth <= 768 ? "40px 25px" : "40px 75px",
            }}
        >

            <ModalForm
                title={"Update User Status"}
                value={toggle}
                onClose={onHandleToggle}
                handleSubmit={handleSubmit}
                onHandleSubmit={onHandleSubmit}
                height={100}
            >
                <SelectRHF
                    label="Update Status"
                    name="status"
                    control={control}
                    error={errors.status}
                    options={[
                        { label: "Activate", value: true },
                        { label: "Deactivate", value: false }
                    ]}
                    isRequired={true}

                />

            </ModalForm>
            <div style={{ margin: "16px 0", width: "100%" }}>
                <div
                    style={{
                        display: "flex",
                        flexWrap: "wrap",
                        justifyContent: "space-between",
                        flexDirection: windowWidth <= 768 ? "column" : "row",
                        alignItems: "center",
                        gap: "20px",
                    }}
                >
                    <Space size={20} align="center" style={{ flex: 1, minWidth: 50, height: 150 }}>
                        <Avatar size={90} shape="square" style={{ fontWeight: "bolder", letterSpacing: 0 }}>  {data?.data.Profile.first_name[0]} {data?.data.Profile.last_name[0]}</Avatar>
                        <div>
                            <Space size={"middle"}>
                                <h2
                                    className={PrimaryFont.className}
                                    style={{ margin: "0 0 4px 0", fontSize: 20, fontWeight: 600 }}
                                >
                                    {data?.data.Profile.first_name} {data?.data.Profile.last_name}
                                </h2>
                                <Tag
                                    icon={data?.data.is_active ? <CheckCircleOutlined /> : <CloseCircleOutlined />}
                                    color={data?.data.is_active ? "green" : "red"}
                                >
                                    {data?.data.is_active ? "Active" : "Deactivated"}
                                </Tag>
                            </Space>
                            <div style={{ color: "#6b7280", fontSize: 14, marginBottom: 4 }}>
                                {data?.data.email}
                            </div>
                            <div
                                style={{
                                    color: "#6b7280",
                                    fontSize: 14,
                                    maxWidth: 500,
                                }}
                            >
                                {data?.data.Role.name}
                            </div>
                        </div>
                    </Space>


                    <Space
                        size={10}
                        style={{
                            width: windowWidth <= 768 ? "100%" : "auto",
                            display: "flex",
                            justifyContent: "flex-end",
                        }}
                    >
                        <Button
                            onClick={onHandleToggle}
                            style={{
                                height: 45,
                                flex: windowWidth <= 768 ? 1 : undefined,
                                paddingInline: 15,
                                width: windowWidth <= 768 ? "100%" : "auto",
                                padding: "10px 25px",
                            }}
                        >
                            Update Status
                        </Button>

                        <Button
                            style={{
                                height: 45,
                                paddingInline: 15,
                                padding: 10,
                                minWidth: "fit-content",
                            }}
                            onClick={toggleModal}
                        >
                            <TbTrash size={23} style={{ strokeWidth: "1.5px" }} />
                        </Button>
                    </Space>

                </div>
            </div>

            <Tabs
                defaultActiveKey="1"
                items={[
                    {
                        label: "Booking History", key: "1", children: <Space orientation="vertical" size="middle" style={{ width: '100%' }}>
                            {BookingData?.data.edges.map(({ node: { booking_id, status, service, schedule_end_time, schedule_start_time, branch, therapist, amount, items } }) => {
                                const statusConfig = getStatusConfig(status);

                                return (
                                    <Card
                                        key={booking_id}
                                        style={{
                                            width: '100%',
                                            borderRadius: '12px',
                                        }}
                                        hoverable
                                    >
                                        <Space orientation="vertical" size="middle" style={{ width: '100%' }}>
                                            <div style={{
                                                display: 'flex',
                                                justifyContent: 'space-between',
                                                alignItems: 'flex-start',
                                                flexWrap: 'wrap',
                                                gap: '12px'
                                            }}>
                                                <div>
                                                    <Title level={4} style={{ marginBottom: '4px' }}>
                                                        {service.name}
                                                    </Title>
                                                    <Text type="secondary" style={{ fontSize: '13px' }}>
                                                        Ref: {booking_id.slice(-8)}
                                                    </Text>
                                                </div>

                                                <Tag
                                                    icon={statusConfig.icon}
                                                    color={statusConfig.color}
                                                    style={{ fontSize: '14px', padding: '4px 12px' }}
                                                >
                                                    {statusConfig.text}
                                                </Tag>
                                            </div>

                                            {/* Details Grid */}
                                            <div style={{
                                                paddingTop: '16px',
                                                borderTop: '1px solid #f0f0f0'
                                            }}>
                                                <Row gutter={[16, 16]}>
                                                    <Col xs={24} sm={12} md={6}>
                                                        <Space orientation="vertical" size={4}>
                                                            <Space>
                                                                <CalendarOutlined style={{ color: '#8c8c8c' }} />
                                                                <Text type="secondary" strong style={{ fontSize: '12px' }}>
                                                                    DATE
                                                                </Text>
                                                            </Space>
                                                            <Text style={{ fontSize: '14px' }}>
                                                                {format(schedule_start_time, "MMMM dd, yyyy hh:mm aa")}
                                                            </Text>
                                                            <Text type="secondary" style={{ fontSize: '13px' }}>
                                                                {format(schedule_end_time, "MMMM dd, yyyy hh:mm aa")}
                                                            </Text>
                                                        </Space>
                                                    </Col>

                                                    <Col xs={24} sm={12} md={6}>
                                                        <Space orientation="vertical" size={4}>
                                                            <Space>
                                                                <ClockCircleOutlined style={{ color: '#8c8c8c' }} />
                                                                <Text type="secondary" strong style={{ fontSize: '12px' }}>
                                                                    DURATION
                                                                </Text>
                                                            </Space>
                                                            <Text style={{ fontSize: '14px' }}>
                                                                {items.reduce((a, b) => (a + b.DurationPrice.duration), 0)}
                                                            </Text>
                                                        </Space>
                                                    </Col>

                                                    <Col xs={24} sm={12} md={6}>
                                                        <Space orientation="vertical" size={4}>
                                                            <Space>
                                                                <EnvironmentOutlined style={{ color: '#8c8c8c' }} />
                                                                <Text type="secondary" strong style={{ fontSize: '12px' }}>
                                                                    LOCATION
                                                                </Text>
                                                            </Space>
                                                            <Text style={{ fontSize: '14px' }}>
                                                                {branch.name}
                                                            </Text>
                                                        </Space>
                                                    </Col>

                                                    <Col xs={24} sm={12} md={6}>
                                                        <Space orientation="vertical" size={4}>
                                                            <Space>
                                                                <UserOutlined style={{ color: '#8c8c8c' }} />
                                                                <Text type="secondary" strong style={{ fontSize: '12px' }}>
                                                                    THERAPIST
                                                                </Text>
                                                            </Space>
                                                            <Text style={{ fontSize: '14px' }}>
                                                                {therapist?.Profile?.first_name && therapist?.Profile?.last_name ? `${therapist?.Profile?.first_name} ${therapist?.Profile?.last_name}` : "N/A"}
                                                            </Text>
                                                        </Space>
                                                    </Col>

                                                    <Col xs={24}>
                                                        <div style={{
                                                            display: 'flex',
                                                            justifyContent: 'space-between',
                                                            alignItems: 'center',
                                                            paddingTop: '12px',
                                                            borderTop: '1px solid #f0f0f0'
                                                        }}>
                                                            <Text type="secondary" strong style={{ fontSize: '12px' }}>
                                                                TOTAL AMOUNT
                                                            </Text>
                                                            <Text strong style={{ fontSize: '18px', color: '#1890ff' }}>
                                                                {Intl.NumberFormat("en-PH", { style: "currency", currency: "PHP" }).format(amount)}
                                                            </Text>
                                                        </div>
                                                    </Col>
                                                </Row>
                                            </div>
                                        </Space>
                                    </Card>
                                );
                            })}
                        </Space>
                    },
                    {
                        label: "Device Sessions", key: "2", children: <Space style={{
                            width: " 100%"
                        }} orientation="vertical" size={"middle"} >
                            {data?.data.DeviceSessions.length === 0 ?
                                <>
                                    <Card>
                                        <NoData />
                                    </Card>

                                </>
                                :
                                data?.data.DeviceSessions.map(({ device_session_id, browser, device_name, device_type, ip_address, is_active, last_seen
                                }) => (
                                    <Col style={{ width: "100%" }} xs={24} lg={100} key={device_session_id}>
                                        <Card
                                            style={{
                                                width: "100%",
                                                borderRadius: '12px',
                                            }}
                                        >
                                            <Space orientation="vertical" size="middle" style={{ width: '100%' }}>
                                                <div style={{ width: "100%", display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                                    <Space size="middle">
                                                        <Avatar
                                                            size={56}
                                                            icon={getDeviceIcon(device_type)}
                                                            style={{
                                                                backgroundColor: is_active ? '#52c41a20' : '#00000010',
                                                                color: is_active ? '#52c41a' : '#8c8c8c'
                                                            }}
                                                        />
                                                        <div>
                                                            <Title level={4} style={{ marginBottom: '4px' }}>
                                                                {device_name}
                                                            </Title>
                                                            <Text type="secondary">{browser}</Text>
                                                        </div>
                                                    </Space>

                                                    <Badge
                                                        status={is_active ? "success" : "default"}
                                                        text={
                                                            <Tag
                                                                icon={is_active ? <CheckCircleOutlined /> : <CloseCircleOutlined />}
                                                                color={is_active ? "success" : "default"}
                                                            >
                                                                {is_active ? 'Active' : 'Inactive'}
                                                            </Tag>
                                                        }
                                                    />
                                                </div>

                                                <div style={{
                                                    paddingTop: '16px',
                                                    borderTop: '1px solid #f0f0f0'
                                                }}>
                                                    <Row gutter={[16, 16]}>
                                                        <Col span={12}>
                                                            <Space orientation="vertical" size={4}>
                                                                <Space>
                                                                    <EnvironmentOutlined style={{ color: '#8c8c8c' }} />
                                                                    <Text type="secondary" strong style={{ fontSize: '12px' }}>
                                                                        IP ADDRESS
                                                                    </Text>
                                                                </Space>
                                                                <Text code style={{ fontSize: '14px' }}>
                                                                    {ip_address}
                                                                </Text>
                                                            </Space>
                                                        </Col>

                                                        <Col span={12}>
                                                            <Space orientation="vertical" size={4}>
                                                                <Text type="secondary" strong style={{ fontSize: '12px' }}>
                                                                    DEVICE TYPE
                                                                </Text>
                                                                <Text style={{ fontSize: '14px', textTransform: 'capitalize' }}>
                                                                    {device_type}
                                                                </Text>
                                                            </Space>
                                                        </Col>

                                                        <Col span={24}>
                                                            <Space orientation="vertical" size={4}>
                                                                <Space>
                                                                    <ClockCircleOutlined style={{ color: '#8c8c8c' }} />
                                                                    <Text type="secondary" strong style={{ fontSize: '12px' }}>
                                                                        LAST SEEN
                                                                    </Text>
                                                                </Space>
                                                                <Text style={{ fontSize: '14px' }}>
                                                                    {format(new Date(last_seen), "MMMM dd, yyyy")}
                                                                </Text>
                                                            </Space>
                                                        </Col>
                                                    </Row>
                                                </div>
                                            </Space>
                                        </Card>
                                    </Col>
                                ))
                            }
                        </Space>
                    },
                    {
                        label: "Audit Logs", key: "3", children: (
                            <Space style={{ width: "100%" }} orientation="vertical" size="middle">
                                {data?.data.Logs.length === 0 ? (
                                    <Card>
                                        <NoData />
                                    </Card>
                                ) : (
                                    data?.data.Logs.map(({ logs_id, action, description, created_at }, index) => {
                                        const getActionConfig = (action: string) => {
                                            const map: Record<string, { color: string; bg: string; icon: React.ReactNode; label: string }> = {
                                                CREATE: { color: "#52c41a", bg: "#52c41a15", icon: <CheckCircleOutlined />, label: "Created" },
                                                UPDATE: { color: "#1890ff", bg: "#1890ff15", icon: <SyncOutlined />, label: "Updated" },
                                                DELETE: { color: "#ff4d4f", bg: "#ff4d4f15", icon: <CloseCircleOutlined />, label: "Deleted" },
                                                LOGIN: { color: "#722ed1", bg: "#722ed115", icon: <UserOutlined />, label: "Login" },
                                                LOGOUT: { color: "#fa8c16", bg: "#fa8c1615", icon: <CloseCircleOutlined />, label: "Logout" },
                                            };
                                            return map[action?.toUpperCase()] ?? {
                                                color: "#8c8c8c", bg: "#8c8c8c15", icon: <ExclamationCircleOutlined />, label: action
                                            };
                                        };

                                        const cfg = getActionConfig(action);

                                        return (
                                            <Card
                                                key={logs_id}
                                                style={{ width: "100%", borderRadius: "12px" }}
                                                styles={{ body: { padding: "16px 20px" } }}
                                                hoverable
                                            >
                                                <div style={{ display: "flex", alignItems: "flex-start", gap: "16px" }}>

                                                    {/* Timeline dot + line */}
                                                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flexShrink: 0 }}>
                                                        <Avatar
                                                            size={40}
                                                            icon={cfg.icon}
                                                            style={{ backgroundColor: cfg.bg, color: cfg.color, fontSize: "16px" }}
                                                        />
                                                        {index !== (data?.data.Logs.length ?? 1) - 1 && (
                                                            <div style={{ width: 2, flex: 1, minHeight: 20, backgroundColor: "#f0f0f0", margin: "6px 0" }} />
                                                        )}
                                                    </div>

                                                    {/* Content */}
                                                    <div style={{ flex: 1, minWidth: 0 }}>
                                                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8, marginBottom: 6 }}>
                                                            <Space size={8}>
                                                                <Tag
                                                                    color={cfg.color}
                                                                    style={{
                                                                        fontSize: "12px",
                                                                        fontWeight: 600,
                                                                        padding: "2px 10px",
                                                                        borderRadius: 20,
                                                                        letterSpacing: "0.5px",
                                                                        border: `1px solid ${cfg.color}40`,
                                                                        backgroundColor: cfg.bg,
                                                                        color: cfg.color,
                                                                    }}
                                                                >
                                                                    {cfg.label}
                                                                </Tag>
                                                            </Space>

                                                            <Space size={6}>
                                                                <ClockCircleOutlined style={{ color: "#8c8c8c", fontSize: 12 }} />
                                                                <Text type="secondary" style={{ fontSize: 12 }}>
                                                                    {format(new Date(created_at), "MMMM dd, yyyy · hh:mm aa")}
                                                                </Text>
                                                            </Space>
                                                        </div>

                                                        <Text style={{ fontSize: 14, color: "#262626", display: "block", lineHeight: 1.6 }}>
                                                            {description}
                                                        </Text>

                                                        <Text type="secondary" style={{ fontSize: 11, marginTop: 4, display: "block" }}>
                                                            ID: {logs_id.slice(-10)}
                                                        </Text>
                                                    </div>
                                                </div>
                                            </Card>
                                        );
                                    })
                                )}
                            </Space>
                        )
                    },
                ]}
            />
        </div >
    )

}
