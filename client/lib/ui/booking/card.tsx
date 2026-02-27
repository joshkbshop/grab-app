"use client"

import { PrimaryFont } from '@/lib/typography'
import { ClockCircleOutlined, ClockCircleFilled } from '@ant-design/icons'
import { Card, Flex, Space, Tag, Divider, Button } from 'antd'
import { useRouter } from 'next/navigation'
import formatCurrency from '@/lib/util/currency'
import { statusColors } from '@/lib/util/colors';
interface Props {
    fullname: string
    service: string
    startTime: string
    endTime: string
    amount: number
    booking_id: string
    status: string
}

export default function BookingCard({ amount, booking_id, endTime, fullname, service, startTime, status }: Props) {

    const router = useRouter()
    return (
        <Card style={{ width: "100%" }}>
            <Flex align='center' justify='space-between' wrap={true}>
                <Space orientation='vertical' size={0} style={{ flex: 1, minWidth: 0 }}>
                    <h2 className={PrimaryFont.className} style={{ margin: 0, fontSize: 18, fontWeight: "normal" }}>
                        {fullname}
                    </h2>
                    <span style={{ margin: 0, fontSize: 13, fontWeight: "normal" }} className={PrimaryFont.className}>{service}</span>
                </Space>
                <Tag
                    color={statusColors[status] || "default"}
                    style={{
                        padding: "10px 20px",
                        borderRadius: 8,
                        fontSize: 14,
                        fontWeight: "bolder",
                    }}
                >
                    {status}
                </Tag>
            </Flex>

            <Divider />

            <Flex justify='space-between' align='center' wrap={true}>
                <Space align='center' orientation='vertical' size={0}>
                    <ClockCircleOutlined style={{ fontSize: 16 }} />
                    <h2 className={PrimaryFont.className} style={{ fontWeight: "bold", fontSize: 16 }}>
                        {startTime}
                    </h2>
                    <span className={PrimaryFont.className}>Start Time</span>
                </Space>

                <div style={{ flex: 1, borderBottom: "2px dashed #ccc", margin: "0 24px" }} />

                <Space align='center' orientation='vertical' size={0}>
                    <ClockCircleFilled style={{ fontSize: 16 }} />
                    <h2 className={PrimaryFont.className} style={{ fontWeight: "bold", fontSize: 16 }}>
                        {endTime}
                    </h2>
                    <span className={PrimaryFont.className}>End Time</span>
                </Space>
            </Flex>

            <Divider />

            <Flex align='center' justify='space-between' wrap={true}>
                <Space orientation='vertical' size={0}>
                    <h2 className={PrimaryFont.className} style={{ margin: 0, fontWeight: "normal", fontSize: 18 }}>
                        {formatCurrency(amount)}
                    </h2>
                    <span className={PrimaryFont.className} style={{ margin: 0, fontSize: 14 }}>120 MINS</span>
                </Space>

                <Button
                    onClick={() => router.push(`/dashboard/booking/${booking_id}`)}
                    size='large'
                    style={{
                        background: "#5B3721",
                        color: "#fff",
                        border: "none",
                        borderRadius: 5,
                        paddingInline: 20,
                        fontWeight: "bold",
                        height: 44,
                        fontSize: 13
                    }}
                >
                    View Details
                </Button>
            </Flex>
        </Card>
    )
}
