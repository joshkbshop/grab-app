/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import useFormQuery from '@/lib/hooks/useQuery'
import { PrimaryFont } from '@/lib/typography'
import { Button, Table, Alert, Tag, Space, Typography, Flex, Spin, Descriptions, Card, Divider } from 'antd'
import { CalendarOutlined, UserOutlined, DollarOutlined, PhoneOutlined, MailOutlined, HomeOutlined, PrinterOutlined, DownloadOutlined, ClockCircleOutlined } from '@ant-design/icons'
import type { ColumnsType } from 'antd/es/table'
import { motion } from 'motion/react'
import { useParams } from 'next/navigation'

const { Text, Title } = Typography

// Type definitions
interface AddOn {
    addon_id: string
    name: string
    price: number
    quantity?: number
}

interface Service {
    service_id: string
    name: string
    description?: string
}

interface Profile {
    first_name: string
    last_name: string
}

interface User {
    Profile: Profile
}

interface Booking {
    booking_id: string
    amount: number
    status?: string
    customer_email?: string
    customer_phone?: string
    customer_address?: string
    booking_date?: string
    payment_method?: string
    created_at?: string
    notes?: string
    duration?: string
    tax?: number
    discount?: number
    service: Service
    user: User
    addons?: AddOn[]
}

interface BookingResponse {
    data: Booking
}

export default function BookingInvoicePage() {
    const { id } = useParams()

    const { data, isLoading, error } = useFormQuery<BookingResponse>({
        key: ["Booking", id],
        url: `bookings/getBookingById?id=${id}`,
        headers: {
            "x-api-version": process.env.NEXT_PUBLIC_X_API_VERSION,
            "x-api-key": process.env.NEXT_PUBLIC_X_API_KEY,
            Authorization: `Bearer ${process.env.NEXT_PUBLIC_BEARER}`,
        },
    })

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat("en-US", {
            currency: "PHP",
            style: "currency"
        }).format(amount)
    }

    const formatDate = (dateString?: string) => {
        if (!dateString) return 'N/A'
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        })
    }

    const getStatusColor = (status?: string) => {
        const statusColors: Record<string, string> = {
            'pending': 'orange',
            'confirmed': 'blue',
            'completed': 'green',
            'cancelled': 'red',
            'paid': 'cyan',
        }
        return statusColors[status?.toLowerCase() || ''] || 'default'
    }

    const handlePrint = () => {
        window.print()
    }

    if (isLoading) {
        return (
            <Flex justify="center" align="center" style={{ height: "70vh" }}>
                <Spin size="large" />
            </Flex>
        )
    }

    if (error) {
        return (
            <div style={{ padding: 20 }}>
                <Alert
                    message="Error Loading Invoice"
                    description="Unable to fetch booking details. Please try again later."
                    type="error"
                    showIcon
                />
            </div>
        )
    }

    const booking = data?.data

    if (!booking) {
        return (
            <div style={{ padding: 20 }}>
                <Alert
                    message="Booking Not Found"
                    description="The requested booking could not be found."
                    type="warning"
                    showIcon
                />
            </div>
        )
    }

    // Calculate service amount (base price)
    const serviceAmount = booking.amount - (booking.addons?.reduce((sum, addon) => sum + (addon.price * (addon.quantity || 1)), 0) || 0)

    // Calculate add-ons total
    const addonsTotal = booking.addons?.reduce((sum, addon) => sum + (addon.price * (addon.quantity || 1)), 0) || 0

    // Calculate totals
    const subtotal = serviceAmount + addonsTotal
    const taxAmount = booking.tax || 0
    const discountAmount = booking.discount || 0
    const totalAmount = subtotal + taxAmount - discountAmount

    // Table columns for services and add-ons
    const itemColumns: ColumnsType<any> = [
        {
            title: 'Item',
            dataIndex: 'name',
            key: 'name',
            render: (text: string, record: any) => (
                <div>
                    <Text strong>{text}</Text>
                    {record.description && (
                        <div>
                            <Text type="secondary" style={{ fontSize: 12 }}>
                                {record.description}
                            </Text>
                        </div>
                    )}
                </div>
            ),
        },
        {
            title: 'Duration',
            dataIndex: 'duration',
            key: 'duration',
            align: 'center',
            width: 120,
            render: (duration: string) => (
                <Text>{duration || '-'}</Text>
            ),
        },
        {
            title: 'Quantity',
            dataIndex: 'quantity',
            key: 'quantity',
            align: 'center',
            width: 100,
            render: (qty: number) => <Text>{qty || 1}</Text>,
        },
        {
            title: 'Unit Price',
            dataIndex: 'price',
            key: 'price',
            align: 'right',
            width: 150,
            render: (price: number) => (
                <Text className={PrimaryFont.className}>
                    {formatCurrency(price)}
                </Text>
            ),
        },
        {
            title: 'Amount',
            dataIndex: 'total',
            key: 'total',
            align: 'right',
            width: 150,
            render: (_, record: any) => (
                <Text strong className={PrimaryFont.className}>
                    {formatCurrency(record.price * (record.quantity || 1))}
                </Text>
            ),
        },
    ]

    // Prepare table data
    const serviceItem = {
        key: 'service',
        name: booking.service.name,
        description: booking.service.description,
        duration: booking.duration,
        quantity: 1,
        price: serviceAmount,
        type: 'service'
    }

    const addonItems = booking.addons?.map((addon, index) => ({
        key: `addon-${index}`,
        name: addon.name,
        description: 'Add-on Service',
        duration: '-',
        quantity: addon.quantity || 1,
        price: addon.price,
        type: 'addon'
    })) || []

    const tableData = [serviceItem, ...addonItems]

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            style={{ padding: 20, maxWidth: 1000, margin: '0 auto' }}
        >
            <Card
                style={{
                    boxShadow: '0 4px 16px rgba(0,0,0,0.1)',
                    borderRadius: 12
                }}
            >
                {/* Header */}
                <Flex justify="space-between" align="start" style={{ marginBottom: 32 }}>
                    <div>
                        <Title level={2} style={{ margin: 0, color: '#5B3721' }}>
                            INVOICE
                        </Title>
                        <Text type="secondary">Booking Invoice Details</Text>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                        <Text strong style={{ fontSize: 16, color: '#5B3721' }}>
                            Asian Massage
                        </Text>
                        <div style={{ marginTop: 8 }}>
                            <Text type="secondary" style={{ fontSize: 12 }}>
                                Goldrich Mansion, Cuangco Street<br />
                                Pio Del Pilar, Makati, Philippines<br />
                                asianmassage@gmail.com
                            </Text>
                        </div>
                    </div>
                </Flex>

                {/* Invoice Number and Status */}
                <Flex justify="space-between" align="center" style={{ marginBottom: 24 }}>
                    <Space direction="vertical" size={0}>
                        <Text type="secondary">Invoice Number</Text>
                        <Text
                            strong
                            className={PrimaryFont.className}
                            style={{
                                fontSize: 24,
                                fontFamily: 'monospace',
                                color: '#5B3721'
                            }}
                        >
                            #{booking.booking_id.slice(-8).toUpperCase()}
                        </Text>
                    </Space>
                    <Tag
                        color={getStatusColor(booking.status)}
                        style={{
                            fontSize: 14,
                            padding: '8px 16px',
                            fontWeight: 'bold',
                            textTransform: 'uppercase'
                        }}
                    >
                        {booking.status || 'PENDING'}
                    </Tag>
                </Flex>

                <Divider />

                {/* Bill To */}
                <div style={{ marginBottom: 24 }}>
                    <Title level={5} style={{ color: '#5B3721' }}>
                        <UserOutlined /> Bill To
                    </Title>
                    <Descriptions column={1} size="small">
                        <Descriptions.Item label="Customer Name">
                            <Text strong>
                                {booking.user.Profile.first_name} {booking.user.Profile.last_name}
                            </Text>
                        </Descriptions.Item>
                        {booking.customer_email && (
                            <Descriptions.Item label={<Space><MailOutlined /> Email</Space>}>
                                {booking.customer_email}
                            </Descriptions.Item>
                        )}
                        {booking.customer_phone && (
                            <Descriptions.Item label={<Space><PhoneOutlined /> Phone</Space>}>
                                {booking.customer_phone}
                            </Descriptions.Item>
                        )}
                        {booking.customer_address && (
                            <Descriptions.Item label={<Space><HomeOutlined /> Address</Space>}>
                                {booking.customer_address}
                            </Descriptions.Item>
                        )}
                    </Descriptions>
                </div>

                <Divider />

                {/* Booking Information */}
                <div style={{ marginBottom: 24 }}>
                    <Title level={5} style={{ color: '#5B3721' }}>
                        <CalendarOutlined /> Booking Information
                    </Title>
                    <Descriptions column={2} bordered size="small">
                        <Descriptions.Item label="Booking Date">
                            {formatDate(booking.booking_date)}
                        </Descriptions.Item>
                        <Descriptions.Item label="Created Date">
                            {formatDate(booking.created_at)}
                        </Descriptions.Item>
                        {booking.payment_method && (
                            <Descriptions.Item label="Payment Method" span={2}>
                                <Text style={{ textTransform: 'capitalize' }}>
                                    {booking.payment_method}
                                </Text>
                            </Descriptions.Item>
                        )}
                        {booking.notes && (
                            <Descriptions.Item label="Notes" span={2}>
                                {booking.notes}
                            </Descriptions.Item>
                        )}
                    </Descriptions>
                </div>

                <Divider />

                {/* Services and Add-ons Table */}
                <div style={{ marginBottom: 24 }}>
                    <Title level={5} style={{ color: '#5B3721', marginBottom: 16 }}>
                        Services & Add-ons
                    </Title>
                    <Table
                        columns={itemColumns}
                        dataSource={tableData}
                        pagination={false}
                        bordered
                        size="small"
                    />
                </div>

                <Divider />

                {/* Payment Summary */}
                <div style={{ marginBottom: 24 }}>
                    <Title level={5} style={{ color: '#5B3721' }}>
                        <DollarOutlined /> Payment Summary
                    </Title>
                    <div style={{
                        background: '#fafafa',
                        padding: 24,
                        borderRadius: 8,
                        border: '1px solid #e0e0e0'
                    }}>
                        <Flex justify="space-between" style={{ marginBottom: 12 }}>
                            <Text>Service Amount:</Text>
                            <Text className={PrimaryFont.className}>
                                {formatCurrency(serviceAmount)}
                            </Text>
                        </Flex>

                        {addonsTotal > 0 && (
                            <Flex justify="space-between" style={{ marginBottom: 12 }}>
                                <Text>Add-ons Total:</Text>
                                <Text className={PrimaryFont.className}>
                                    {formatCurrency(addonsTotal)}
                                </Text>
                            </Flex>
                        )}

                        <Flex justify="space-between" style={{ marginBottom: 12 }}>
                            <Text strong>Subtotal:</Text>
                            <Text strong className={PrimaryFont.className}>
                                {formatCurrency(subtotal)}
                            </Text>
                        </Flex>

                        {taxAmount > 0 && (
                            <Flex justify="space-between" style={{ marginBottom: 12 }}>
                                <Text>Tax:</Text>
                                <Text className={PrimaryFont.className}>
                                    {formatCurrency(taxAmount)}
                                </Text>
                            </Flex>
                        )}

                        {discountAmount > 0 && (
                            <Flex justify="space-between" style={{ marginBottom: 12 }}>
                                <Text type="success">Discount:</Text>
                                <Text type="success" className={PrimaryFont.className}>
                                    -{formatCurrency(discountAmount)}
                                </Text>
                            </Flex>
                        )}

                        <Divider style={{ margin: '12px 0' }} />

                        <Flex justify="space-between" align="center">
                            <Text strong style={{ fontSize: 18 }}>Total Amount:</Text>
                            <Text
                                strong
                                className={PrimaryFont.className}
                                style={{
                                    fontSize: 28,
                                    color: '#5B3721'
                                }}
                            >
                                {formatCurrency(totalAmount)}
                            </Text>
                        </Flex>
                    </div>
                </div>

                {/* Action Buttons */}
                <Flex justify="flex-end" gap={12} className="no-print">
                    <Button
                        size="large"
                        icon={<PrinterOutlined />}
                        onClick={handlePrint}
                    >
                        Print Invoice
                    </Button>
                    <Button
                        type="primary"
                        size="large"
                        icon={<DownloadOutlined />}
                        style={{
                            background: '#5B3721',
                            borderColor: '#5B3721'
                        }}
                    >
                        Download PDF
                    </Button>
                </Flex>

                {/* Footer */}
                <Divider />
                <Text type="secondary" style={{ fontSize: 12, textAlign: 'center', display: 'block' }}>
                    Thank you for your business! For any questions regarding this invoice, please contact us.
                </Text>
            </Card>

            {/* Print Styles */}
            <style jsx global>{`
                @media print {
                    body * {
                        visibility: hidden;
                    }
                    .ant-card, .ant-card * {
                        visibility: visible;
                    }
                    .ant-card {
                        position: absolute;
                        left: 0;
                        top: 0;
                        width: 100%;
                        box-shadow: none;
                    }
                    .no-print, .no-print * {
                        display: none !important;
                    }
                }
            `}</style>
        </motion.div>
    )
}