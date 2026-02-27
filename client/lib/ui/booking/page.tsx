/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react-hooks/set-state-in-effect */
"use client"

import { useEffect, useMemo, useState } from 'react'
import { Button, Card, Col, DatePicker, Flex, message, Row, Select, Space } from 'antd'
import { motion } from 'motion/react'
import { format, formatISO, parseISO } from 'date-fns'
import { useWatch } from 'react-hook-form'
import { SearchProps } from 'antd/es/input'
import { SubmitHandler } from 'react-hook-form'


//component
import BookingCard from './card'
import SelectRHF from '@/components/select'

//lib & hook
import useSocket from '@/lib/hooks/useSocket';
import useFormMutation from '@/lib/hooks/useMutation'
import useFormHook from '@/lib/hooks/useFormHook'
import Template from '../template'
import NoData from '../nodata'
import SpinLoading from '@/lib/loading/loading'
import getLocalStorage from '@/lib/util/localStorage'
import { getAccessToken } from '@/lib/util/accessToken'
import { useGetBooking } from '@/lib/hooks/form/booking/booking.query'
import { useGetBranch } from '@/lib/hooks/form/branch/branch.query'
import { CreateBooking } from '@/lib/validation/booking.validation'
import { CreateBookingFormField } from '@/lib/types'
import { PrimaryFont } from '@/lib/typography'
import { Profile } from '@/lib/interface/profile'
import { Settings } from '@/lib/interface/settings'
import { useGetService } from '@/lib/hooks/form/service/service.query'
import { BookingData } from '@/lib/interface/result'

interface LocalData {
    user_id: string,
    Profile?: Profile;
    Settings?: Settings
}
export default function BookingPage() {

    const [mounted, setMounted] = useState(false);

    const socket = useSocket()
    const [localData, setLocalData] = useState<LocalData | null>(null)

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setMounted(true);
        setLocalData(getLocalStorage());
    }, []);

    const [toggle, setToggle] = useState<boolean>(false)
    const [search, setSearch] = useState<string>("");
    const [sortBy, setSortBy] = useState<string>("desc")
    const [orderBy, setOrderBy] = useState<string>("created_at");
    const [type, setType] = useState<string | undefined>("");
    const [status, setStatus] = useState<string>("");
    const [limit, setLimit] = useState<number>(20)
    const [schedule_start_time, set_schedule_start_time] = useState<string | undefined>("");
    const [schedule_end_time, set_schedule_end_time] = useState<string | undefined>("")
    const [branch_id, set_branch_id] = useState<string | undefined>("")
    const [selectedServiceId, setSelectedServiceId] = useState<string | null>("")
    const [selectedDurationPrice, setSelectedDurationPriceId] = useState<string | null>("")
    const [authorization] = useState<string | null>(getAccessToken)
    const [after, setAfter] = useState<string | null>()

    const [bookings, setBookings] = useState<BookingData['data']['edges']>([]);

    const onHandleToggle = () => {
        setToggle((prev) => !prev)
    }

    const { data: BranchData } = useGetBranch({
        limit: 100,
        orderBy: "created_at",
        sortBy: "asc",
        after,
        branch_id,
        search
    })

    const { data, isLoading, refetch } = useGetBooking({
        orderBy,
        sortBy,
        type, status,
        authorization,
        after,
        limit,
        schedule_start_time,
        schedule_end_time,
        search,
        branch_id,
        user_id:
            localData?.Settings?.name === "Client"
                ? localData?.user_id
                : undefined
    })
    useEffect(() => {
        setBookings([]);
        setAfter(null);
    }, [
        status,
        type,
        search,
        branch_id,
        schedule_start_time,
        schedule_end_time,
        orderBy,
        sortBy,
        limit
    ]);
    useEffect(() => {
        if (data?.data?.edges) {
            setBookings((prev: BookingData['data']['edges']) => {
                const newEdges = data.data.edges.filter(
                    edge => !prev.some(prevEdge => prevEdge.node.booking_id === edge.node.booking_id)
                );
                return [...prev, ...newEdges];
            });
        }
    }, [data]);

    const handleLoadMore = () => {
        if (data?.data.pageInfo.hasNextPage) {
            setAfter(data.data.pageInfo.endCursor);
        }
    };

    useEffect(() => {
        if (after) {
            refetch();
        }
    }, [after, refetch]);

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

        type: (value) => {
            setType(typeof value === "string" ? value : undefined);
            setAfter(null);
        },

        status: (value) => {
            setStatus(typeof value === "string" ? value : "");
            setAfter(null);
        },

        schedule_start_time: (value) => {
            set_schedule_start_time(
                typeof value === "string" ? value : undefined
            );
            setAfter(null);
        },

        schedule_end_time: (value) => {
            set_schedule_end_time(
                typeof value === "string" ? value : undefined
            );
            setAfter(null);
        },

        branch_id: (value) => {
            set_branch_id(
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

    const handleSelectChange = (key: string, value: unknown) => {
        selectKeyToSetter[key]?.(value, key);
    };



    const handleSearch: SearchProps["onSearch"] = (value) => {
        setSearch(value);
        setAfter(null)
    }


    useEffect(() => {
        const handleUpdate = () => refetch()
        socket.on("booking:create", handleUpdate)
        socket.on("bookingUpadateStatus:updated", handleUpdate);

        return () => {
            socket.off("booking:create", handleUpdate)
            socket.off("bookingUpadateStatus:updated", handleUpdate);
        }
    }, [socket, refetch])


    const { control, errors, handleSubmit, setValue } = useFormHook({
        schema: CreateBooking,
        defaultValues: {
            customer_id: "",
            branch_id: "",
            duration: null as unknown as number,
            service: "" as "salon" | "massage",
            type: undefined,
            service_id: undefined,
            schedule_start_time: ""

        }
    })

    const service_type = useWatch({
        control,
        name: "service",
    });

    const massage_type = useWatch({
        control,
        name: "type",
    })

    const { data: ServiceData } = useGetService({
        sortBy: "desc",
        orderBy: "created_at",
        limit: 50,
        slug: service_type
    })


    useEffect(() => {
        if (service_type === "salon") {
            setValue("type", "in-house", {
                shouldValidate: true,
                shouldDirty: true,
            });
        } else {
            setValue("type", undefined, {
                shouldValidate: true,
                shouldDirty: true,
            });
        }
    }, [service_type, setValue])


    const mutation = useFormMutation<CreateBookingFormField>({
        key: ["Booking"],
        method: "POST",
        url: "bookings/createBooking",
        headers: {
            "x-api-version": process.env.NEXT_PUBLIC_X_API_VERSION,
            "x-api-key": process.env.NEXT_PUBLIC_X_API_KEY,
            Authorization: `Bearer ${authorization}`,
        },
    })

    useEffect(() => {
        if (localData?.user_id) {
            setValue("customer_id", localData.user_id, {
                shouldValidate: true,
                shouldDirty: true,
            });
        }
    }, [localData, setValue]);

    const onHandleSubmit: SubmitHandler<CreateBookingFormField> = (data) => {

        mutation.mutate({
            branch_id: data.branch_id,
            customer_id: localData?.user_id as string ?? "",
            duration: data.duration,
            schedule_start_time: data.schedule_start_time,
            service: data.service,
            type: data.type,
            service_id: data.service_id
        }, {
            onSuccess: () => message.success("Successfully created"),
            onError: () => message.error("There is something wrong while creating a booking")
        })
    }



    const selectedService = useMemo(() => {
        if (!selectedServiceId || !ServiceData?.data?.edges) return null;

        return ServiceData.data.edges.find(
            ({ node }) => node.service_id === selectedServiceId
        )?.node;
    }, [selectedServiceId, ServiceData]);

    if (!mounted) return null;
    return (
        <Template
            onHandleAddNew={onHandleToggle}
            onSelectChange={handleSelectChange}
            onSearch={handleSearch}
            handleSubmit={handleSubmit}
            onHandleSubmit={onHandleSubmit}
            modalTitle='ADD NEW BOOKING'
            isModalOpen={toggle}
            modalChildren={
                <>
                    <Space style={{ width: "100%" }} orientation='vertical' size={10}>
                        <SelectRHF
                            control={control}
                            label='Branch'
                            name='branch_id'
                            options={BranchData?.data.edges.map(({ node: { name, branch_id } }) => ({
                                label: name,
                                value: branch_id
                            })) ?? []}
                            error={errors.branch_id}
                            isRequired
                        />
                        <SelectRHF
                            control={control}
                            label='Select service'
                            name='service'
                            error={errors.service}
                            isRequired
                            options={[
                                { label: "Massage", value: "massage" },
                                { label: "Salon", value: "salon" },
                            ]}
                        />


                        {service_type === "massage" && (
                            <SelectRHF
                                control={control}
                                label='Select massage type'
                                name='type'
                                error={errors.type}
                                isRequired
                                options={[
                                    { label: "HOME SERVICE", value: "home-service" },
                                    { label: "IN HOUSE", value: "in-house" },
                                ]}
                            />
                        )}

                        {massage_type && (
                            <Space style={{ width: "100%" }} orientation='vertical'>
                                <Select
                                    size="large"
                                    allowClear
                                    style={{ width: "100%", height: 45, border: errors.service_id ? "1px solid red" : "1px solid black" }}
                                    value={selectedServiceId}
                                    onChange={(value) => {
                                        setSelectedServiceId(value)
                                        setSelectedDurationPriceId(value)
                                        setValue("service_id", value)
                                    }}
                                    options={ServiceData?.data.edges.map(({ node: { name, service_id } }) => ({
                                        value: service_id, label: name
                                    }))}
                                />

                                <h2 className={PrimaryFont.className} style={{ fontSize: 16 }}>
                                    Duration & Price
                                </h2>

                                {selectedService?.DurationPrice.map(({ price, duration, duration_price_id }:
                                    { price: number, duration: number, duration_price_id: string }
                                ) => (
                                    <Card key={duration_price_id}
                                        hoverable
                                        onClick={() => {
                                            setSelectedDurationPriceId(duration_price_id)
                                            setValue("duration", duration)
                                        }}
                                        style={{
                                            border:
                                                selectedDurationPrice === duration_price_id
                                                    ? "2px solid #5B3721"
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
                        )}
                        <Space orientation='vertical' style={{ width: "100%" }}>
                            <Flex align='center' gap={4}>
                                <label className={PrimaryFont.className}>Schedule Start Time</label>
                                <span style={{ color: "red" }}>*</span>
                            </Flex>
                            <DatePicker
                                showTime={{ minuteStep: 30, use12Hours: true, format: "hh:mm" }}
                                style={{
                                    width: "100%",
                                    height: 45,
                                    border: errors.schedule_start_time ? "1px solid red" : "1px solid #000",
                                }}
                                allowClear

                                onChange={(date) => {
                                    if (date) {
                                        const jsDate = date.toDate();
                                        setValue("schedule_start_time", formatISO(jsDate), {
                                            shouldValidate: true,
                                            shouldDirty: true,
                                        });
                                    } else {
                                        setValue("schedule_start_time", undefined as unknown as any, {
                                            shouldValidate: true,
                                            shouldDirty: true,
                                        });
                                    }
                                }}
                            />
                            {errors.schedule_start_time && <p style={{ color: "red" }}>{errors.schedule_start_time.message}</p>}

                        </Space>

                    </Space>
                </>
            }
            csv={{
                data: data?.data.edges.map(({ node: { branch: { name }, type, status, schedule_start_time, schedule_end_time,
                    amount, customer, therapist } }) => ({
                        branch: name,
                        type,
                        status,
                        schedule_start_time: format(schedule_start_time, "MMMM dd, yyyy hh:mm aa"),
                        schedule_end_time: format(schedule_end_time, "MMMM dd, yyyy hh:mm aa"),
                        amount,
                        customer: customer?.Profile
                            ? `${customer.Profile.first_name} ${customer.Profile.last_name}`
                            : "",
                        therapist: therapist?.Profile
                            ? `${therapist.Profile.first_name} ${therapist.Profile.last_name}`
                            : "",
                    })) ?? [],
                headers: [
                    { key: "branch", label: "Branch" },
                    { key: "type", label: "Type" },
                    { key: "status", label: "Status" },
                    { key: "schedule_start_time", label: "Start Time" },
                    { key: "schedule_end_time", label: "End Time" },
                    { key: "amount", label: "Amount" },
                    { key: "customer", label: "Customer" },
                    { key: "therapist", label: "Therapist" }
                ],
                filename: `booking-${new Date().toLocaleTimeString()}`
            }}
            selectFilter={[
                {
                    key: "filtering_desc_asc",
                    label: "Filtering & Sorting",
                    type: "select",
                    options: [
                        { label: "Latest: Scheduled Time", key: "schedule_start_time", value: "schedule_start_time|desc" },
                        { label: "Oldest: Scheduled End", key: "schedule_end_time", value: "schedule_start_time|asc" },
                        { label: "Latest: Date Created", key: "created_at_desc", value: "created_at|desc" },
                        { label: "Oldest: Date Created", key: "created_at_asc", value: "created_at|asc" }
                    ]
                },
                {
                    key: "branch_id",
                    label: "Branch Type",
                    type: "select",
                    options: BranchData?.data.edges.map(({ node: { branch_id, name } }) => ({
                        key: branch_id,
                        label: name,
                        value: branch_id
                    }))
                },
                {
                    key: "type",
                    label: "Branch Type",
                    type: "select",
                    options: [
                        { key: "in-house", label: "IN HOUSE", value: "in-house" },
                        { key: "home-service", label: "Home Service", value: "home-service" }
                    ]
                },
                {
                    key: "status",
                    label: "Booking Status",
                    type: "select",
                    options: [
                        { label: "PENDING", key: "PENDING", value: "PENDING" },
                        { label: "CONFIRM", key: "CONFIRM", value: "CONFIRM" },
                        { label: "ASSIGN", key: "ASSIGN", value: "ASSIGN" },
                        { label: "COMPLETED", key: "COMPLETED", value: "COMPLETED" },
                        { label: "PAID", key: "PAID", value: "PAID" },
                        { label: "CANCELED", key: "CANCELED", value: "CANCELED" }
                    ]
                },
                {
                    key: "schedule",
                    label: "Select Start Time - End time",
                    type: "timeRange"
                }
            ]}
        >
            <Row gutter={[16, 16]}>
                {isLoading ? <SpinLoading /> : data?.data.totalCount === 0 ?
                    <NoData />
                    :
                    bookings?.map(({ node }, index: number) => {
                        const startTime = parseISO(node.schedule_start_time)
                        const endTime = parseISO(node.schedule_end_time)

                        return (
                            <Col
                                key={node.booking_id}
                                xs={24}
                                sm={12}
                                md={8}
                                lg={8}
                                xl={6}
                            >
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{
                                        delay: Math.min(index * 0.05, 0.5),
                                        duration: 0.3
                                    }}
                                >
                                    <BookingCard
                                        fullname={`${node.customer.Profile.first_name} ${node.customer.Profile.last_name}`}
                                        service={node.service.name}
                                        startTime={format(startTime, "h:mm a")}
                                        endTime={format(endTime, "h:mm a")}
                                        amount={node.amount}
                                        booking_id={node.booking_id}
                                        status={node.status}
                                    />
                                </motion.div>
                            </Col>
                        )
                    })}
            </Row>

            {
                data?.data.pageInfo.hasNextPage && (
                    <Flex justify="center" style={{ marginTop: 20 }}>
                        <Button onClick={handleLoadMore} loading={isLoading}>
                            Load More
                        </Button>
                    </Flex>
                )
            }
        </Template >
    )
}
