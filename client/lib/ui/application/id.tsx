"use client"

import React, { useState, useMemo, useEffect } from "react"
import dynamic from "next/dynamic"
import { useParams } from "next/navigation"
import { format } from "date-fns"
import { SubmitHandler } from "react-hook-form"
import Image from "next/image"

const PDFViewer = dynamic(() => import("./pdfviewer"), {
    ssr: false,
    loading: () => false
})

import {
    ClockCircleOutlined,
    MailOutlined,
    PhoneOutlined,
    EnvironmentOutlined,
    CalendarOutlined,
    DownloadOutlined,
    CheckCircleOutlined,
    CloseCircleOutlined,
    CommentOutlined,
} from "@ant-design/icons"

import {
    Button,
    Card,
    Divider,
    Space,
    Tag,
    Descriptions,
    Typography,
    Row,
    Col,
    Flex,
    Tabs,
    TabsProps,
    message,
} from "antd"

const { Title } = Typography



//component
import TextareaHTML from "@/components/textarea"
import ModalForm from "@/components/modal"

//lib & hook
import useFormHook from "@/lib/hooks/useFormHook"
import useFormMutation from "@/lib/hooks/useMutation"
import { ApplicationRemarks } from "@/lib/validation/application.validation"
import { PrimaryFont } from "@/lib/typography"
import { ApplicationRemarksField, ApplicationStatusFormField } from "@/lib/types"
import { getAccessToken } from "@/lib/util/accessToken"
import { useGetApplicationById } from "@/lib/hooks/form/applications/application.query"




export default function ApplicationID() {
    const [mounted, setMounted] = useState(false)
    const [authorization] = useState<string | null>(getAccessToken)
    const { id } = useParams()

    const [isRemarksOpen, setIsRemarksOpen] = useState(false)
    const [remarks, setRemarks] = useState("")

    const onHandleRemarks = () => {
        setIsRemarksOpen((prev) => !prev)
    }

    const { data, isLoading } = useGetApplicationById({
        id,
        authorization,
    })

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setMounted(true)
    }, [])

    useEffect(() => {
        if (data?.data.remarks) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setRemarks(data.data.remarks)
        }
    }, [data?.data.remarks])

    const getStatusConfig = (status: string) => {
        switch (status) {
            case "APPROVED":
                return { color: "green", icon: <CheckCircleOutlined />, text: "Approved" }
            case "REJECTED":
                return { color: "red", icon: <CloseCircleOutlined />, text: "Rejected" }
            default:
                return { color: "orange", icon: <ClockCircleOutlined />, text: "Pending" }
        }
    }

    const statusConfig = useMemo(
        () => getStatusConfig(data?.data.status as string),
        [data?.data.status]
    )

    const statusMutation = useFormMutation<ApplicationStatusFormField>({
        key: ["ApplicationUpdate", id],
        method: "PUT",
        url: `applications/updateApplicationStatus/${id}`,
        headers: {
            "x-api-version": process.env.NEXT_PUBLIC_X_API_VERSION,
            "x-api-key": process.env.NEXT_PUBLIC_X_API_KEY,
            Authorization: `Bearer ${authorization}`,
        },
    })

    const onHandleSubmit: SubmitHandler<ApplicationStatusFormField> = (formData) => {
        statusMutation.mutate(
            { id: String(id), status: formData.status },
            {
                onSuccess: () => message.success("Status updated successfully"),
                onError: () => message.error("Failed to update status"),
            }
        )
    }

    const remarksMutation = useFormMutation<ApplicationRemarksField>({
        key: ["ApplicationRemarksUpdate", id],
        method: "PUT",
        url: `applications/updateApplicationRemarks/${id}`,
        headers: {
            "x-api-version": process.env.NEXT_PUBLIC_X_API_VERSION,
            "x-api-key": process.env.NEXT_PUBLIC_X_API_KEY,
            Authorization: `Bearer ${authorization}`,
        },
    })


    const { register, errors, handleSubmit: HandleRemarks } = useFormHook({
        schema: ApplicationRemarks,
        defaultValues: {
            id: String(id ?? ""),
            remarks
        }
    })

    const onHandleSubmitRemarks: SubmitHandler<ApplicationRemarksField> = (data) => {
        remarksMutation.mutate({ id: data.id, remarks: data.remarks },
            {
                onSuccess: () => {
                    message.success("Remarks already updated")

                    window.location.reload()
                },
                onError: () => {
                    message.error("There is problem while updating")
                }
            }
        )
    }

    const items: TabsProps["items"] = [
        {
            key: "1",
            label: "Resume / CV",
            children: (
                <>
                    <Space style={{ marginBottom: 16 }}>
                        {data?.data.resume_url && (
                            <a href={data.data.resume_url} target="_blank" rel="noopener noreferrer">
                                <Button icon={<DownloadOutlined />}>View Resume</Button>
                            </a>
                        )}
                    </Space>

                    {mounted && data?.data.resume_url && (
                        <PDFViewer urlFile={data.data.resume_url} />
                    )}
                </>
            ),
        },
        {
            key: "2",
            label: "Certificates",
            children: data?.data.Media?.length ? (
                <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                    {data.data.Media.map(({ url }, index: number) => (
                        <div key={index} style={{ position: "relative", width: "100%", height: 500 }}>
                            <Image
                                src={url}
                                alt={`Certificate ${index + 1}`}
                                fill
                                style={{ objectFit: "contain" }}
                            />
                        </div>
                    ))}
                </div>
            ) : (
                <p>No certificates uploaded.</p>
            ),
        },
    ]

    return (
        <div style={{ padding: 24, backgroundColor: "#f5f5f5", minHeight: "100vh" }}>
            {isLoading ? (
                <Flex />
            ) : (
                <Card style={{ maxWidth: 1200, margin: "0 auto" }}>
                    <Row justify="space-between" align="middle">
                        <Col>
                            <Title className={PrimaryFont.className} level={2} style={{ margin: 0 }}>
                                {data?.data.first_name} {data?.data.last_name}
                            </Title>
                        </Col>
                        <Col>
                            <Tag
                                color={statusConfig.color}
                                icon={statusConfig.icon}
                                style={{ fontSize: 16, padding: "5px 12px" }}
                            >
                                {statusConfig.text}
                            </Tag>
                        </Col>
                    </Row>

                    <Divider />

                    <Descriptions
                        column={{ xs: 1, sm: 3 }}
                        layout="vertical"
                        bordered
                        size="middle"
                    >
                        <Descriptions.Item span={3} label={<MailOutlined />}>
                            {data?.data.email}
                        </Descriptions.Item>

                        <Descriptions.Item span={3} label={<PhoneOutlined />}>
                            {data?.data.phone}
                        </Descriptions.Item>

                        <Descriptions.Item span={3} label="Gender">
                            {data?.data.gender}
                        </Descriptions.Item>

                        <Descriptions.Item span={3} label={<EnvironmentOutlined />}>
                            {data?.data.address_line1} {data?.data.address_line2},{" "}
                            {data?.data.city}, {data?.data.province} {data?.data.zip_code}
                        </Descriptions.Item>

                        <Descriptions.Item span={3} label={<CalendarOutlined />}>
                            {format(
                                new Date(data?.data.created_at as string),
                                "MMMM dd, yyyy hh:mm a"
                            )}
                        </Descriptions.Item>

                        <Descriptions.Item
                            span={3}
                            label={
                                <Space>
                                    <CommentOutlined />
                                    Remarks
                                    <Button
                                        type="link"
                                        size="small"
                                        onClick={() => setIsRemarksOpen(true)}
                                    >
                                        Edit
                                    </Button>
                                </Space>
                            }
                        >
                            {data?.data.remarks || "No remarks yet."}
                        </Descriptions.Item>
                    </Descriptions>

                    <Divider />

                    {data?.data.status !== "APPROVED" &&
                        data?.data.status !== "REJECTED" && (
                            <Space
                                size="middle"
                                wrap
                                style={{
                                    width: "100%",
                                    justifyContent: "center",
                                    marginBottom: 16,
                                }}
                            >
                                <Button
                                    type="primary"
                                    icon={<CheckCircleOutlined />}
                                    style={{
                                        backgroundColor: "#52c41a",
                                        borderColor: "#52c41a",
                                    }}
                                    onClick={() =>
                                        onHandleSubmit({ id: String(id), status: "APPROVED" })
                                    }
                                >
                                    Approve
                                </Button>

                                <Button
                                    danger
                                    icon={<CloseCircleOutlined />}
                                    onClick={() =>
                                        onHandleSubmit({ id: String(id), status: "REJECTED" })
                                    }
                                >
                                    Reject
                                </Button>
                            </Space>
                        )}

                    {mounted && <Tabs defaultActiveKey="1" items={items} />}
                </Card>
            )}

            <ModalForm
                title="Update Remarks"
                value={isRemarksOpen}
                onClose={onHandleRemarks}
                width={750}
                handleSubmit={HandleRemarks}
                onHandleSubmit={onHandleSubmitRemarks}
            >

                <TextareaHTML
                    label={"Remarks"}
                    name={"remarks"}
                    register={register}
                    error={errors.remarks}
                    isRequired={true}
                    rows={10}
                />
            </ModalForm>
        </div>
    )
}
