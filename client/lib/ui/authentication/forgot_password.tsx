"use client"

import { MailOutlined, CheckCircleOutlined, ArrowLeftOutlined } from '@ant-design/icons'
import { Button, Card, message, Space, Spin, Typography, Result } from 'antd'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { SubmitHandler } from 'react-hook-form'

//components
import InputPropsHTML from '@/components/input'

//lib & hook
import useFormHook from '@/lib/hooks/useFormHook'
import useMounted from '@/lib/hooks/useMounted'
import useFormMutation from '@/lib/hooks/useMutation'
import { AuthRegisterFormField } from '@/lib/types'
import { PrimaryFont } from '@/lib/typography'
import { AuthRegister } from '@/lib/validation/auth.valdation'
import SpinLoading from '@/lib/loading/loading'

const { Paragraph, Title, Text } = Typography

export default function ForgotPassword() {
    const [emailSent, setEmailSent] = useState(false)
    const [submittedEmail, setSubmittedEmail] = useState('')
    const mounted = useMounted()
    const router = useRouter()

    const { register, errors, handleSubmit } = useFormHook({
        schema: AuthRegister,
        defaultValues: {
            email: ""
        }
    })

    const mutation = useFormMutation<AuthRegisterFormField>({
        key: ["ForgotPassword"],
        method: "POST",
        url: "auth/forgot_password"
    })

    const onHandleSubmit: SubmitHandler<AuthRegisterFormField> = (data) => {
        mutation.mutate({
            email: data.email,
        }, {
            onSuccess: () => {
                setSubmittedEmail(data.email)
                setEmailSent(true)
                message.success("Password reset link sent successfully!")
            },
            onError: () => {
                message.error("Failed to send email. Please try again")
            }
        })
    }

    const onHandleRouteBack = () => {
        router.push("/auth/login")
    }

    const handleResendEmail = () => {
        mutation.mutate({
            email: submittedEmail,
        }, {
            onSuccess: () => {
                message.success("Email resent successfully!")
            },
            onError: () => {
                message.error("Failed to resend email. Please try again")
            }
        })
    }

    if (!mounted) {
        return <SpinLoading />
    }

    // Success State - Email Sent
    if (emailSent) {
        return (
            <div style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                minHeight: "100vh",
                padding: "40px 20px"
            }}>
                <Card
                    style={{
                        // width: "100%",
                        width: 650,
                        borderRadius: 16,
                    }}
                >
                    <Result
                        status="success"
                        icon={
                            <div style={{
                                width: 100,
                                height: 100,
                                borderRadius: '50%',
                                background: 'linear-gradient(135deg, #52c41a 0%, #73d13d 100%)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                margin: '0 auto'
                            }}>
                                <CheckCircleOutlined style={{ fontSize: 56, color: '#fff' }} />
                            </div>
                        }
                        title={
                            <Title
                                className={PrimaryFont.className}
                                level={2}
                                style={{
                                    marginTop: 24,
                                    marginBottom: 8,
                                    color: "#1a1a1a",
                                    fontSize: 32,
                                    fontWeight: 700
                                }}
                            >
                                Check Your Email
                            </Title>
                        }
                        subTitle={
                            <div style={{ marginBottom: 24 }}>
                                <Paragraph style={{ fontSize: 16, color: '#666', marginBottom: 8 }}>
                                    We{"'"}ve sent a password reset link to:
                                </Paragraph>
                                <Text strong style={{ fontSize: 18, color: '#5B3721' }}>
                                    {submittedEmail}
                                </Text>
                            </div>
                        }
                    />

                    <Card
                        size="small"
                        style={{
                            background: '#f9fafb',
                            border: '1px solid #e8ebf0',
                            marginBottom: 24
                        }}
                    >
                        <Space orientation="vertical" size={8} style={{ width: '100%' }}>
                            <Text strong style={{ fontSize: 14 }}>
                                What{"'"}s next?
                            </Text>
                            <div style={{ paddingLeft: 8 }}>
                                <Text style={{ fontSize: 14, color: '#666', display: 'block', marginBottom: 4 }}>
                                    • Check your inbox and spam folder
                                </Text>
                                <Text style={{ fontSize: 14, color: '#666', display: 'block', marginBottom: 4 }}>
                                    • Click the reset link in the email
                                </Text>
                                <Text style={{ fontSize: 14, color: '#666', display: 'block' }}>
                                    • Create your new password
                                </Text>
                            </div>
                        </Space>
                    </Card>

                    <Space orientation="vertical" size={12} style={{ width: '100%' }}>
                        <Button
                            type="primary"
                            size="large"
                            onClick={onHandleRouteBack}
                            icon={<ArrowLeftOutlined />}
                            style={{
                                height: 48,
                                borderRadius: 8,
                                fontSize: 16,
                                fontWeight: 600,
                                background: "#5B3721",
                                width: '100%',
                                border: "none"
                            }}
                        >
                            Back to Login
                        </Button>

                        <div style={{ textAlign: 'center' }}>
                            <Text style={{ color: '#666', fontSize: 14 }}>
                                Didn{"'"}t receive the email?{" "}
                            </Text>
                            <Button
                                type="link"
                                onClick={handleResendEmail}
                                disabled={mutation.isPending}
                                style={{
                                    padding: 0,
                                    height: "auto",
                                    fontWeight: 600,
                                    color: "#5B3721"
                                }}
                            >
                                {mutation.isPending ? 'Sending...' : 'Resend'}
                            </Button>
                        </div>
                    </Space>
                </Card>
            </div>
        )
    }

    // Initial State - Email Input Form
    return (
        <div style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            minHeight: "100vh",
        }}>
            <Card
                style={{
                    width: "100%",
                    maxWidth: 550,
                    borderRadius: 16,
                    border: "none"
                }}
            >
                {/* Header Section */}
                <div style={{ textAlign: 'center', marginBottom: 32 }}>
                    <div style={{
                        width: 80,
                        height: 80,
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, #5B3721 0%, #8B5A3C 100%)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto 24px'
                    }}>
                        <MailOutlined style={{ fontSize: 40, color: '#fff' }} />
                    </div>

                    <Title
                        className={PrimaryFont.className}
                        level={2}
                        style={{
                            marginBottom: 8,
                            color: "#1a1a1a",
                            fontSize: 32,
                            fontWeight: 700
                        }}
                    >
                        Forgot Your Password?
                    </Title>
                    <Paragraph style={{
                        fontSize: 16,
                        color: "#666",
                        marginBottom: 0
                    }}>
                        Don{"'"}t worry! Enter your email and we{"'"}ll send you a reset link.
                    </Paragraph>
                </div>

                {/* Form Section */}
                <form onSubmit={handleSubmit(onHandleSubmit)}>
                    <Space orientation='vertical' size={20} style={{ width: '100%' }}>
                        <InputPropsHTML
                            label="Email Address"
                            name="email"
                            register={register}
                            error={errors.email}
                            isRequired
                            prefix={<MailOutlined />}
                        />

                        <Button
                            type="primary"
                            size="large"
                            htmlType='submit'
                            disabled={mutation.isPending}
                            style={{
                                height: 48,
                                borderRadius: 8,
                                fontSize: 16,
                                fontWeight: 600,
                                background: "#5B3721",
                                width: '100%',
                                border: "none"
                            }}
                        >
                            {mutation.isPending ? (
                                <><Spin size="small" style={{ marginRight: 8 }} /> Sending...</>
                            ) : (
                                "Send Reset Link"
                            )}
                        </Button>

                        <Button
                            onClick={onHandleRouteBack}
                            disabled={mutation.isPending}
                            icon={<ArrowLeftOutlined />}
                            style={{
                                height: 48,
                                borderRadius: 8,
                                fontSize: 16,
                                fontWeight: 600,
                                width: "100%",
                                border: "2px solid #e0e0e0"
                            }}
                        >
                            Back to Login
                        </Button>
                    </Space>
                </form>

                {/* Help Text */}
                <Card
                    size="small"
                    style={{
                        marginTop: 24,
                        background: '#fff9e6',
                        border: '1px solid #ffe58f'
                    }}
                >
                    <div style={{ display: 'flex', gap: 12 }}>
                        <MailOutlined style={{ color: '#faad14', fontSize: 18, marginTop: 2 }} />
                        <div>
                            <Text strong style={{ fontSize: 14, display: 'block', marginBottom: 4 }}>
                                Need help?
                            </Text>
                            <Text style={{ fontSize: 13, color: '#666' }}>
                                Make sure to check your spam folder if you don{"'"}t see the email in your inbox.
                            </Text>
                        </div>
                    </div>
                </Card>
            </Card>
        </div>
    )
}