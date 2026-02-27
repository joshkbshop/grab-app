"use client"

import React, { useState, useMemo, useEffect } from 'react';
import { Button, Card, Flex, Divider, Space, Tag, Select, message, Radio, Modal, Row, Col, Typography, Timeline } from 'antd';
import { CalendarOutlined, ExclamationCircleOutlined, PlusCircleOutlined, ReloadOutlined, UserAddOutlined, UserOutlined } from '@ant-design/icons';
import { useParams } from 'next/navigation';
import { format } from 'date-fns'
import { SubmitHandler } from 'react-hook-form';


//component
import ModalForm from '@/components/modal';

//lib & hook
import useFormMutation from '@/lib/hooks/useMutation';
import useFormHook from '@/lib/hooks/useFormHook';
import { hasAnyPermission } from '@/lib/util/hasAnyPermisison';
import { AddOnFormField, AssignYouSelfFormField, BookingAddTherapistFormField, BookingUpdateStatusField } from '@/lib/types';
import { AddBookingItem, AssignYouSelf, BookingTherapist, BookingUpdateStatus } from '@/lib/validation/booking.validation';
import { getAccessToken } from '@/lib/util/accessToken';
import { useBookingId } from '@/lib/hooks/form/booking/booking.query';
import { useGetService } from '@/lib/hooks/form/service/service.query';
import { useGetRoleTherapist } from '@/lib/hooks/form/roles/role.query';
import { PrimaryFont } from '@/lib/typography';
import { TbBuildingBank, TbMoneybag } from 'react-icons/tb';
import useSocket from '@/lib/hooks/useSocket';
import SpinLoading from '@/lib/loading/loading';
import { statusColors } from '@/lib/util/colors';
import getLocalStorage from '@/lib/util/localStorage';

const { Title, Text } = Typography


interface LocalData {
    user_id: string,
    Settings: {
        name: string
        permission: []
    }
}


export default function BookingID() {

    const [authorization] = useState<string | null>(getAccessToken)
    const [localData, setLocalData] = useState<LocalData | null>(null)

    const { id } = useParams()
    const socket = useSocket();
    const [isTherapistOpen, setIsTherapistOpen] = useState<boolean>(false);
    const [isUpdatedStatus, setIsUpdatedStatus] = useState<boolean>(false);
    const [isPaymentMethod, setIsPaymentMethod] = useState<boolean>(false);
    const [selectedServiceId, setSelectedServiceId] = useState<string | null>("")
    const [selectedDurationPrice, setSelectedDurationPriceId] = useState<string | null>("")
    const [selectedStatus, setSelecetdStatus] = useState<string | null>()
    const [isAddOns, setIsAddOns] = useState<boolean>(false);
    const [selectedUser, setSelectedUser] = useState<string | null>()


    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setLocalData(getLocalStorage());
    }, [])

    const { data: BookingDataID, isLoading, refetch } = useBookingId({
        id: id,
        authorization
    })

    const { data: ServiceData } = useGetService({
        limit: 50,
        orderBy: "created_at",
        sortBy: "desc",
    })


    const { data: UserData } = useGetRoleTherapist({
        orderBy: "",
        sortBy: "",
        authorization,
    })

    const toggleUpdateStatusModal = () => {
        setIsUpdatedStatus((prev) => !prev)
    }

    const toggleServiceAddOnModal = () => {
        setIsAddOns(prev => !prev)
    }

    const toggleTherapistModal = () => {
        setIsTherapistOpen(prev => !prev)
    }

    const togglePaymentModal = () => {
        setIsPaymentMethod(prev => !prev)
    }


    useEffect(() => {
        const handleUpdate = () => refetch()
        socket.on("bookingUpdateStatus:updated", handleUpdate);

        return () => {
            socket.off("bookingUpdateStatus:updated", handleUpdate);
        }
    }, [socket, refetch])


    //mutation

    const { handleSubmit: AddonHandleSubmit, setValue: addOnSetValue, isLoading: AddonLoading } = useFormHook({
        schema: AddBookingItem,
        defaultValues: {
            duration_price_id: ""
        }
    })

    const AddOnMutation = useFormMutation({
        key: ["AddOnBooking", BookingDataID?.data.items[0].booking_item_id],
        method: "PATCH",
        url: `bookings/addBookingAddon/${BookingDataID?.data.items[0].booking_item_id}`,
        headers: {
            "x-api-version": process.env.NEXT_PUBLIC_X_API_VERSION,
            "x-api-key": process.env.NEXT_PUBLIC_X_API_KEY,
            Authorization: `Bearer ${authorization}`,
        },

    })


    const onHandleAddOnMutation: SubmitHandler<AddOnFormField> = (data) => {
        AddOnMutation.mutate({
            duration_price_id: data.duration_price_id
        }, {
            onSuccess: () => {
                message.success("Add on added successfully")
            },
            onError: (err) => {
                console.log(err)
            }
        })
    }
    // Update Status 


    const { handleSubmit: UpdateStatusHandleSubmit, setValue: UpdateStatusSetValue, isLoading: UdpateStatusLoading } = useFormHook({
        schema: BookingUpdateStatus,
        defaultValues: {
            status: "",
            booking_id: String(id ?? "")
        }
    })


    const UdpateStatusMutation = useFormMutation<BookingUpdateStatusField>({
        key: ["Update Booking Status", id],
        method: "PUT",
        url: `bookings/updateBookingStatus/${id}`,
        headers: {
            "x-api-version": process.env.NEXT_PUBLIC_X_API_VERSION,
            "x-api-key": process.env.NEXT_PUBLIC_X_API_KEY,
            Authorization: `Bearer ${authorization}`,
        },

    })

    const onHandleUpdateStatus: SubmitHandler<BookingUpdateStatusField> = (data) => {
        UdpateStatusMutation.mutate({
            booking_id: data.booking_id,
            status: data.status
        }, {
            onSuccess: () => {
                message.success("Booking Status Updated")
                setIsUpdatedStatus(false)
            },
            onError: (err) => {
                console.log("Error: ", err)
            }
        })
    }


    const onHandleClientCancelBooking: SubmitHandler<BookingUpdateStatusField> = (data) => {
        UdpateStatusMutation.mutate({
            booking_id: data.booking_id,
            status: "CANCELED"
        }, {
            onSuccess: () => {
                message.success("Booking Status Updated")
                setIsUpdatedStatus(false)
            },
            onError: (err) => {
                console.log("Error: ", err)
            }
        })
    }

    // --- end update status

    // add asign therapist


    const { handleSubmit: TherapsitHandleSubmit, setValue: TherapistSetValue, isLoading: TherapistLoading } = useFormHook({
        schema: BookingTherapist,
        defaultValues: {
            booking_id: String(id ?? ""),
            user_id: ""
        }
    })


    const AddTherapsitToBooking = useFormMutation<BookingAddTherapistFormField>({
        key: ["AddTherapist", id],
        method: "PATCH",
        url: `bookings/addBookingTherapist/${id}`,
        headers: {
            "x-api-version": process.env.NEXT_PUBLIC_X_API_VERSION,
            "x-api-key": process.env.NEXT_PUBLIC_X_API_KEY,
            Authorization: `Bearer ${authorization}`,
        },
    })


    const onHandleTherapsitSubmit: SubmitHandler<BookingAddTherapistFormField> = (data) => {
        AddTherapsitToBooking.mutate({
            booking_id: data.booking_id,
            user_id: data.user_id
        }, {
            onSuccess: () => {
                message.success("Assigned Therapist")
            },
            onError: (err) => {
                console.log(err)
                message.error("There is something wrong when updating")
            }
        })
    }

    // --- end add asign therapist


    // Therapist Assign yourself


    const { handleSubmit: AssignTherapistHandeSubmit, errors, setValue: SetValueAssign } = useFormHook({
        schema: AssignYouSelf,
        defaultValues: {
            user_id: ""
        }
    })

    console.log(errors)

    useEffect(() => {
        if (localData?.user_id) {
            SetValueAssign("user_id", String(localData.user_id))
        }
    }, [localData?.user_id, SetValueAssign])
    const AssignYourselfMutation = useFormMutation<AssignYouSelfFormField>({
        key: ["Assignyourself", id, localData?.user_id],
        method: "PATCH",
        url: `bookings/asignyourself/${id}`,
        headers: {
            "x-api-version": process.env.NEXT_PUBLIC_X_API_VERSION,
            "x-api-key": process.env.NEXT_PUBLIC_X_API_KEY,
            Authorization: `Bearer ${authorization}`,
        },
    })


    const onHandleAssignYourSelfSubmit: SubmitHandler<AssignYouSelfFormField> = (data) => {
        AssignYourselfMutation.mutate({
            user_id: data.user_id
        }, {
            onSuccess: () => {
                message.success("You have successfully accepted this booking")
            },
            onError: (err) => {
                console.log(err)
                message.error("Failed to accept booking. Please try again.")
            }
        })
    }


    // --- end therapist assign yourself


    const onHandleAssignYourSelf = () => {
        Modal.confirm({
            title: "Accept Booking",
            icon: <ExclamationCircleOutlined />,
            content: "Are you sure you want to accept this booking?",
            centered: true,
            style: {
                fontSize: 18
            },
            onOk: () => {
                AssignTherapistHandeSubmit(onHandleAssignYourSelfSubmit)()
            }
        })
    }

    const onHandleCancelBooking = () => {
        Modal.confirm({
            title: "Cancel Booking",

            content: 'Are you sure you want to cancel this booking? This action cannot be undone.',
            okText: 'Yes, Cancel',
            okType: 'danger',
            cancelText: 'No',
            centered: true,
            style: {
                fontSize: 18
            },
            onOk: () => {
                UpdateStatusHandleSubmit(onHandleClientCancelBooking)()
            }
        })
    }

    // end asign therapist


    // end mutation

    const selectedService = useMemo(() => {
        if (!selectedServiceId || !ServiceData?.data?.edges) return null;

        return ServiceData.data.edges.find(
            ({ node }) => node.service_id === selectedServiceId
        )?.node;
    }, [selectedServiceId, ServiceData]);

    const booking = BookingDataID?.data


    const bookingDetails = useMemo(() => {
        if (!booking) return []
        return [
            {
                label: "Name",
                value: `${booking.customer.Profile.first_name} ${booking.customer.Profile.last_name}`,
            },
            {
                label: "Email Address",
                value: booking.customer.email,
            },
            {
                label: "Address",
                value: `${booking.customer.Profile.Address[0].address_line1} ${booking.customer.Profile.Address[0].address_line2} ${booking.customer.Profile.Address[0].city}, ${booking.customer.Profile.Address[0].province} ${booking.customer.Profile.Address[0].zip_code}`,
            },
            {
                label: "Status",
                value: booking.status,
            },
            {
                label: "Booking Schedule",
                value: `${format(
                    new Date(booking.schedule_start_time),
                    "MMMM dd, yyyy hh:mm a"
                )} - ${format(
                    new Date(booking.schedule_end_time),
                    "hh:mm a"
                )}`,
            },
            {
                label: "Branch",
                value: booking.branch.name.replaceAll("-", " "),
            },
            {
                label: "Service Type",
                value: booking.type.toUpperCase().replaceAll("-", " "),
            },
            {
                label: "Therapist Name",
                value: booking.therapist ? `${booking.therapist.Profile.first_name} ${booking.therapist.Profile.last_name}` : "Unassigned",
            },
        ]
    }, [booking])

    if (isLoading || !booking) {
        return (
            <SpinLoading />
        )
    }
    const services = booking.items.map((item) => ({
        name: item.DurationPrice.service.name,
        duration: `${item.DurationPrice.duration} minutes`,
        price: item.DurationPrice.price,
        addons: item.addons.map(({ durationPrice, }) => {
            return {
                name: durationPrice.service.name,
                duration: `${durationPrice.duration} minutes`,
                price: durationPrice.price,
            }
        })
    }))
    const totalPrice = booking.items.reduce((total: number, item) => {
        const basePrice = item.DurationPrice.price;

        const extraPrice = item.addons?.reduce((addonTotal: number, addon) => {
            return addonTotal + (addon.durationPrice.price ?? 0);
        }, 0) ?? 0;

        const serviceCharge = booking.type === "home-service" ? 100 : 0;

        return total + basePrice + extraPrice + serviceCharge;
    }, 0);




    if (AddonLoading || UdpateStatusLoading || TherapistLoading || UdpateStatusMutation.isPending) {
        return (
            <SpinLoading />
        )
    }
    return (
        <div style={{
            width: "100%",
            minHeight: '100vh',
            background: '',
            padding: '32px'
        }}>


            <>
                <ModalForm
                    width={750}
                    value={isTherapistOpen}
                    title='Select a Therapist'
                    onClose={toggleTherapistModal}
                    handleSubmit={TherapsitHandleSubmit}
                    onHandleSubmit={onHandleTherapsitSubmit}
                >
                    <h2 className={PrimaryFont.className} style={{ fontSize: 16 }}>Therapist Name</h2>
                    <Select
                        size="large"
                        allowClear
                        suffixIcon={<UserOutlined />}
                        style={{ width: "100%", height: 45 }}
                        placeholder="Select therapist"
                        onChange={(value) => {
                            console.log(value)
                            setSelectedUser(value);
                            TherapistSetValue("user_id", value);
                        }}
                        options={
                            UserData?.data.user?.map(({ user_id, Profile }) => ({
                                label: `${Profile.first_name} ${Profile.last_name}`,
                                value: user_id,
                            })) || []
                        }
                    />

                </ModalForm>
                <ModalForm
                    width={750}
                    value={isAddOns}
                    title='Select a Service / Addons'
                    onClose={toggleServiceAddOnModal}
                    handleSubmit={AddonHandleSubmit}
                    onHandleSubmit={onHandleAddOnMutation}
                >
                    <h2 className={PrimaryFont.className} style={{ fontSize: 16 }}>Select a Service / Add on</h2>
                    <Select
                        size="large"
                        allowClear
                        style={{ width: "100%", height: 45 }}
                        value={selectedServiceId}
                        onChange={(value) => {
                            setSelectedServiceId(value)
                            setSelectedDurationPriceId(value)
                        }}
                        options={ServiceData?.data.edges.map(({ node: { name, service_id } }) => ({
                            value: service_id, label: name
                        }))}
                    />


                    <Divider />

                    <Space orientation='vertical' style={{ width: "100%" }}>

                        {selectedService &&
                            <h2 className={PrimaryFont.className} style={{ fontSize: 16 }}>
                                Duration & Price
                            </h2>
                        }

                        {selectedService?.DurationPrice.map(({ price, duration, duration_price_id }) => (
                            <Card key={duration_price_id}
                                hoverable
                                onClick={() => {
                                    setSelectedDurationPriceId(duration_price_id)
                                    addOnSetValue("duration_price_id", duration_price_id, { shouldValidate: true })
                                }}
                                style={{
                                    border:
                                        selectedDurationPrice === duration_price_id
                                            ? "2px solid #244C3C"
                                            : "1px solid #ddd",
                                    borderRadius: 8,
                                    cursor: "pointer",
                                }}
                            >
                                <Flex justify="space-between" align="center">
                                    <span>
                                        {duration} minutes
                                    </span>
                                    <strong>₱{price.toLocaleString()}</strong>
                                </Flex>
                            </Card>
                        ))}


                    </Space>
                </ModalForm>
                <ModalForm
                    width={750}
                    value={isUpdatedStatus}
                    title='Booking Update Status'
                    onClose={toggleUpdateStatusModal}
                    handleSubmit={UpdateStatusHandleSubmit}
                    onHandleSubmit={onHandleUpdateStatus}
                >
                    <h2 className={PrimaryFont.className} style={{ fontSize: 16 }}>Status Update</h2>
                    <Select
                        size="large"
                        allowClear
                        suffixIcon={<UserOutlined />}
                        style={{ width: "100%", height: 45 }}
                        onChange={(value) => {
                            setSelecetdStatus(value)
                            UpdateStatusSetValue("status", value)
                        }}
                        options={[
                            { value: 'CONFIRMED', label: 'CONFIRMED' },
                            { value: 'START', label: 'START SESSION' },
                            { value: 'END', label: 'END SESSION' },
                            { value: 'COMPLETED', label: 'COMPLETED' },
                            { value: 'PAID', label: 'PAID' },
                            { value: 'CANCELLED', label: 'CANCELLED' },
                        ]}
                    />



                </ModalForm>

                <ModalForm
                    title='SELECT YOUR PAYMENT'
                    value={isPaymentMethod}
                    onClose={togglePaymentModal}
                    width={750}
                >
                    <Space style={{ width: "100%" }} orientation='vertical' size={20} >
                        <Card style={{ height: "100px", display: "flex", alignItems: "center" }}>
                            <Radio>
                                <Flex align='center' gap={5} >
                                    <TbMoneybag size={28} style={{ strokeWidth: "1.5px" }} />
                                    <h2 className={PrimaryFont.className} style={{ fontWeight: "normal", fontSize: 18 }}>CASH</h2>
                                </Flex>
                            </Radio>
                        </Card>

                        <Card style={{ height: "100px", display: "flex", alignItems: "center" }}>
                            <Radio>
                                <Flex align="center" gap={5}>
                                    <TbBuildingBank size={28} style={{ strokeWidth: "1.5px" }} />
                                    <h2 className={PrimaryFont.className} style={{ fontWeight: "normal", fontSize: 18 }}>BANK TRANSFER</h2>
                                </Flex>
                            </Radio>
                        </Card>
                    </Space>
                </ModalForm>

                <Space
                    align='center'
                    styles={{
                        root: {
                            width: "100%",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center"
                        }
                    }}>
                    <Flex style={{ width: "100%", padding: "1rem 0" }} align='center' justify="center" gap={12}>

                        {booking.status !== "CANCELED" &&
                            <Flex
                                style={{ width: "100%", padding: "1rem 0" }}
                                align="center"
                                justify="center"
                                gap={12}
                            >
                                {hasAnyPermission(["update.booking"]) && (
                                    <Space style={{ width: "100%" }} align="center" size="small">
                                        {(!booking.therapist_id ||
                                            booking.status !== "PAID" ||
                                            ["Administrator", "Receptionist"].includes(
                                                localData?.Settings?.name ?? ""
                                            )) && (
                                                <>
                                                    {booking.status !== "COMPLETED" && (
                                                        <Button
                                                            size="large"
                                                            onClick={toggleServiceAddOnModal}
                                                            icon={<PlusCircleOutlined />}
                                                            style={{
                                                                background: "#244C3C",
                                                                color: "#fff",
                                                                fontWeight: "bold",
                                                                height: 45,
                                                                paddingInline: 20,
                                                                border: "none",
                                                            }}
                                                        >
                                                            Add-Ons
                                                        </Button>
                                                    )}

                                                    <Button
                                                        size="large"
                                                        onClick={toggleUpdateStatusModal}
                                                        icon={<ReloadOutlined />}
                                                        style={{
                                                            background: "#244C3C",
                                                            border: "none",
                                                            color: "#fff",
                                                            fontWeight: "bold",
                                                            height: 45,
                                                            paddingInline: 20,
                                                        }}
                                                    >
                                                        Update Status
                                                    </Button>
                                                </>
                                            )}

                                        {["Administrator", "Receptionist"].includes(
                                            localData?.Settings?.name ?? ""
                                        ) && (
                                                <Button
                                                    size="large"
                                                    onClick={toggleTherapistModal}
                                                    icon={<UserOutlined />}
                                                    style={{
                                                        background: "#244C3C",
                                                        border: "none",
                                                        color: "#fff",
                                                        fontWeight: "bold",
                                                        height: 45,
                                                        paddingInline: 20,
                                                    }}
                                                >
                                                    Assign
                                                </Button>
                                            )}

                                        {localData?.Settings?.name === "Therapist" || booking.therapist_id && (
                                            <Button
                                                size="large"
                                                onClick={onHandleAssignYourSelf}
                                                icon={<UserAddOutlined />}
                                                style={{
                                                    background: "#244C3C",
                                                    border: "none",
                                                    color: "#fff",
                                                    fontWeight: "bold",
                                                    height: 45,
                                                    paddingInline: 20,
                                                }}
                                            >
                                                Take Booking
                                            </Button>
                                        )}


                                    </Space>
                                )}

                                {localData?.Settings?.name === "Client" && booking.status !== "PAID" && (
                                    <Button
                                        size="large"
                                        onClick={onHandleCancelBooking}
                                        icon={<CalendarOutlined />}
                                        style={{
                                            background: "#B80000",
                                            border: "none",
                                            color: "#fff",
                                            fontWeight: "bold",
                                            height: 45,
                                            paddingInline: 20,
                                        }}
                                    >
                                        Cancel Booking
                                    </Button>
                                )}
                            </Flex>
                        }

                    </Flex>
                </Space>
                <Row
                    gutter={[8, 8]}
                    style={{
                        width: "100%",
                        display: "flex",
                        alignItems: "flex-start",
                        justifyContent: "center"
                    }}>

                    <Col
                        xs={24}
                        sm={24}
                        md={24}
                        lg={16}
                        xl={16}
                    >

                        <Card
                            style={{
                                borderRadius: 10,
                                overflow: 'hidden'
                            }}
                            styles={{
                                header: {
                                    background: '#5B3721',
                                    borderBottom: 'none',
                                    padding: '32px'
                                },
                                body: {
                                    padding: '32px'
                                }
                            }}
                            title={
                                <div>
                                    <Title level={3}
                                        style={{
                                            color: "#fff"
                                        }}>
                                        Booking Details
                                    </Title>
                                    <Text style={{ color: '#fff', fontSize: 16 }}>
                                        Confirmation and Service Information
                                    </Text>
                                </div>
                            }
                        >
                            <Space orientation="vertical" size={0} style={{ width: '100%', marginBottom: 32 }}>
                                <Row gutter={[16, 16]}>
                                    {bookingDetails.map((detail, index) => (
                                        <Col span={24} key={index}>
                                            <Row>
                                                <Col xs={24} md={8}>
                                                    <Text strong style={{ color: '#5B3721' }}>
                                                        {detail.label}:
                                                    </Text>
                                                </Col>
                                                <Col xs={24} md={16}>
                                                    <Text>{detail.value}</Text>
                                                </Col>
                                            </Row>
                                        </Col>
                                    ))}
                                </Row>
                            </Space>


                            <Divider style={{ borderColor: '#FFB366', borderWidth: 2 }} />

                            <div style={{ marginTop: 24 }}>
                                <Title level={4} style={{ fontWeight: "bolder", color: '#5B3721', marginBottom: 20 }}>
                                    Services:
                                </Title>

                                <Space orientation="vertical" size={12} style={{ width: '100%' }}>
                                    <Space orientation="vertical" size={12} style={{ width: '100%' }}>
                                        {services.map((service, index: number) => (
                                            <Card
                                                key={index}
                                                size="small"
                                                style={{
                                                    borderRadius: 8,
                                                    border: '1px solid #FFB366',
                                                    boxShadow: '0 2px 8px rgba(0,0,0,0.06)'
                                                }}
                                                styles={{
                                                    body: {
                                                        padding: '16px 20px'
                                                    }
                                                }}
                                            >
                                                <Flex justify="space-between" align="center">
                                                    <Flex gap={16} align="start">
                                                        <div style={{
                                                            width: 8,
                                                            height: 8,
                                                            background: '#5B3721',
                                                            borderRadius: '50%',
                                                            marginTop: 8,
                                                            flexShrink: 0
                                                        }} />
                                                        <div>
                                                            <span style={{ fontSize: 16, color: '#333' }}>
                                                                {service.name}
                                                            </span>
                                                            <br />
                                                            <Tag color="orange" style={{ fontSize: 15, marginTop: 8 }}>
                                                                {service.duration}
                                                            </Tag>
                                                        </div>
                                                    </Flex>
                                                    <span style={{ fontSize: 20, color: '#B80000' }}>
                                                        ₱{service.price.toLocaleString()}
                                                    </span>
                                                </Flex>
                                            </Card>
                                        ))}
                                    </Space>
                                    <Title level={4} style={{ fontWeight: "bolder", color: '#5B3721' }}>
                                        Add Ons:
                                    </Title>
                                    <Space orientation='vertical' size={12} style={{ width: "100%" }}>
                                        {booking.items.map(({ addons }) => (

                                            addons && addons.map(({ booking_item_addon_id, durationPrice }) => (
                                                <Card
                                                    key={booking_item_addon_id}
                                                    size="small"
                                                    style={{
                                                        borderRadius: 8,
                                                        border: '1px solid #FFB366',
                                                        boxShadow: '0 2px 8px rgba(0,0,0,0.06)'
                                                    }}
                                                    styles={{
                                                        body: {
                                                            padding: '16px 20px'
                                                        }
                                                    }}
                                                >
                                                    <Flex justify="space-between" align="center">
                                                        <Flex gap={16} align="start">
                                                            <div style={{
                                                                width: 8,
                                                                height: 8,
                                                                background: '#5B3721',
                                                                borderRadius: '50%',
                                                                marginTop: 8,
                                                                flexShrink: 0
                                                            }} />
                                                            <div>
                                                                <Text style={{ fontSize: 18, color: '#333' }}>
                                                                    {durationPrice.service.name}
                                                                </Text>
                                                                <br />
                                                                <Tag color="orange" style={{ fontSize: 15, marginTop: 8 }}>
                                                                    {durationPrice.duration} minutes
                                                                </Tag>
                                                            </div>
                                                        </Flex>
                                                        <Text style={{
                                                            fontSize: 20, fontWeight: "bolder",
                                                            color: '#B80000'
                                                        }}>
                                                            ₱{durationPrice.price.toLocaleString()}
                                                        </Text>
                                                    </Flex>

                                                </Card>
                                            ))

                                        ))}
                                    </Space>
                                </Space>

                                <Card
                                    style={{
                                        marginTop: 24,
                                        borderRadius: 8,
                                        background: 'linear-gradient(90deg, #FFF8F0 0%, #FFE4D6 100%)',
                                        border: 'none',
                                        boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
                                    }}
                                    styles={{
                                        body: {
                                            padding: '20px 24px'
                                        }
                                    }}
                                >
                                    <Flex justify="space-between" align="center">
                                        <Title level={4} style={{ margin: 0, color: '#5B3721' }}>
                                            Total Amount:
                                        </Title>
                                        <Text style={{ fontSize: 20, fontWeight: "bolder", color: '#B80000' }}>
                                            ₱{totalPrice.toLocaleString()}
                                        </Text>
                                    </Flex>

                                    <Text style={{ fontStyle: "italic" }}>Note: If you choose Home Service, an extra PHP 100.00 will be added to your total. </Text>
                                </Card>
                            </div>
                        </Card>

                        <div style={{ marginTop: 24, alignItems: 'center' }}>
                            <span style={{ color: '#666', fontSize: 14 }}>
                                For questions or concerns, please contact us at{' '}
                                <span style={{ color: '#5B3721' }}>
                                    asianmassage@spa.com
                                </span>
                            </span>
                        </div>
                    </Col>

                    <Col
                        xs={24}
                        sm={24}
                        md={24}
                        lg={16}
                        xl={16}
                    >
                        <Card
                            styles={{
                                root: {},
                                header: {
                                    background: '#5B3721',
                                    borderBottom: 'none',
                                    padding: '32px'
                                }
                            }}
                            title={
                                <Space orientation='vertical'>
                                    <Title level={3} style={{ color: "#fff" }}>Booking Timeline</Title>
                                    <Text style={{ color: "#fff" }}>
                                        Tracks all changes and events for a booking
                                    </Text>
                                </Space>
                            }
                        >

                            <Timeline
                                mode="alternate"
                                items={booking.BookingLogs.map((log) => ({
                                    key: log.booking_logs_id,
                                    title: format(
                                        new Date(log.created_at),
                                        'MMM dd, yyyy hh:mm aa'
                                    ),
                                    icon: (
                                        <span
                                            style={{
                                                width: 10,
                                                height: 10,
                                                borderRadius: '50%',
                                                backgroundColor: statusColors[log.metadata.status],
                                                display: 'inline-block',
                                            }}
                                        />
                                    ),
                                    content: (
                                        <Space orientation="vertical" size={4}>
                                            <Tag
                                                color={statusColors[log.metadata.status]}
                                                style={{ fontWeight: 'bold' }}
                                            >
                                                {log.metadata.status}
                                            </Tag>

                                            <span className={PrimaryFont.className}>
                                                Start:{' '}
                                                {format(
                                                    new Date(log.metadata.start_time),
                                                    'MMMM dd, yyyy hh:mm aa'
                                                )}
                                            </span>

                                            <span className={PrimaryFont.className}>
                                                End:{' '}
                                                {log.metadata.end_time
                                                    ? format(
                                                        new Date(log.metadata.end_time),
                                                        'MMMM dd, yyyy hh:mm aa'
                                                    )
                                                    : '-'}
                                            </span>
                                        </Space>
                                    ),
                                }))}
                            />
                        </Card>
                    </Col>
                </Row>
            </>
        </div >
    );
}