/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import React, { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation';
import {
    Card,
    Typography,
    Space,
    Button,
    message,
    Spin,
    Progress,
    Alert,
} from "antd";

import {
    LockOutlined,
    CheckCircleOutlined,
    CloseCircleOutlined,
    EyeOutlined,
    EyeInvisibleOutlined,
    SafetyOutlined,
    WarningOutlined,
} from "@ant-design/icons";

import { SubmitHandler } from "react-hook-form";
const { Title, Paragraph, Text } = Typography;

//components
import InputPropsHTML from "@/components/input";

//lib & hook
import useFormHook from "@/lib/hooks/useFormHook";
import useFormMutation from "@/lib/hooks/useMutation";
import { ResetPasswordSchema } from "@/lib/validation/auth.valdation";
import { ResetPasswordFormField } from "@/lib/types";
import { PrimaryFont } from '@/lib/typography';
import SpinLoading from '@/lib/loading/loading';


export default function ResetPassword() {
    const searchParams = useSearchParams();
    const [tokenData, setTokenData] = useState<{ email: string; expiration: string; isValid: boolean } | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const token = searchParams.get('token');

        if (!token) {
            message.error('Invalid reset link');
            setIsLoading(false);
            return;
        }

        try {
            const decoded = JSON.parse(atob(token.split('.')[1])); // Basic JWT decode
            const email = decoded.email;
            const expiration = decoded.exp;
            const currentTime = Math.floor(Date.now() / 1000);

            if (expiration < currentTime) {
                setTokenData({ email, expiration: new Date(expiration * 1000).toLocaleString(), isValid: false });
            } else {
                setTokenData({ email, expiration: new Date(expiration * 1000).toLocaleString(), isValid: true });
            }
        } catch (error) {
            message.error('Invalid or corrupted reset link');
            setTokenData(null);
        }

        setIsLoading(false);
    }, [searchParams]);

    const { handleSubmit, errors, register, watch } = useFormHook({
        schema: ResetPasswordSchema,
        defaultValues: {
            new_password: "",
            confirm_password: "",
        }
    })

    const newPassword = watch("new_password");

    const mutation = useFormMutation<ResetPasswordFormField>({
        key: ["ResetPassword"],
        method: "PUT",
        url: `auth/reset-password`,
    })

    const onHandleSubmit: SubmitHandler<ResetPasswordFormField> = (data) => {
        const token = searchParams.get('token');

        console.log(data)
        mutation.mutate({
            new_password: data.new_password,
            confirm_password: data.confirm_password,
        },
            {
                onSuccess: () => {
                    message.success("Password reset successfully! Redirecting to login...")
                    setTimeout(() => {
                        window.location.href = '/auth/login';
                    }, 2000);
                },
                onError: () => {
                    message.error("Failed to reset password. Please try again.")
                }
            },
        )
    }

    // Password strength checker
    const getPasswordStrength = (password: string) => {
        if (!password) return { strength: 0, text: '', color: '' };

        let strength = 0;
        if (password.length >= 8) strength += 25;
        if (password.length >= 12) strength += 25;
        if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength += 25;
        if (/[0-9]/.test(password)) strength += 15;
        if (/[^a-zA-Z0-9]/.test(password)) strength += 10;

        if (strength < 40) return { strength, text: 'Weak', color: '#ff4d4f' };
        if (strength < 70) return { strength, text: 'Medium', color: '#faad14' };
        return { strength, text: 'Strong', color: '#52c41a' };
    };

    const passwordStrength = getPasswordStrength(newPassword);

    const passwordRequirements = [
        { text: 'At least 8 characters', met: newPassword?.length >= 8 },
        { text: 'Contains uppercase & lowercase', met: /[a-z]/.test(newPassword) && /[A-Z]/.test(newPassword) },
        { text: 'Contains a number', met: /[0-9]/.test(newPassword) },
        { text: 'Contains a special character', met: /[^a-zA-Z0-9]/.test(newPassword) },
    ];

    if (mutation.isPending || isLoading) {
        return <SpinLoading />
    }

    // Show error if no token or invalid token
    if (!tokenData) {
        return (
            <div
                style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    minHeight: "100vh",
                    background: "linear-gradient(135deg, #f5f7fa 0%, #e8ebf0 100%)",
                    padding: "40px 20px"
                }}
            >
                <Card
                    style={{
                        width: "100%",
                        maxWidth: 500,
                        boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
                        borderRadius: 16,
                        border: "1px solid rgba(0,0,0,0.06)",
                        textAlign: 'center'
                    }}
                >
                    <WarningOutlined style={{ fontSize: 64, color: '#ff4d4f', marginBottom: 24 }} />
                    <Title level={3} style={{ color: '#1a1a1a', marginBottom: 16 }}>
                        Invalid Reset Link
                    </Title>
                    <Paragraph style={{ fontSize: 16, color: '#666', marginBottom: 24 }}>
                        This password reset link is invalid or has been corrupted. Please request a new password reset link.
                    </Paragraph>
                    <Button
                        type="primary"
                        size="large"
                        href="/auth/forgot-password"
                        style={{
                            height: 48,
                            borderRadius: 8,
                            fontSize: 16,
                            fontWeight: 600,
                            background: "#5B3721",
                            border: "none"
                        }}
                    >
                        Request New Link
                    </Button>
                </Card>
            </div>
        );
    }

    // Show error if token expired
    if (!tokenData.isValid) {
        return (
            <div
                style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    minHeight: "100vh",
                    background: "linear-gradient(135deg, #f5f7fa 0%, #e8ebf0 100%)",
                    padding: "40px 20px"
                }}
            >
                <Card
                    style={{
                        width: "100%",
                        maxWidth: 500,
                        boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
                        borderRadius: 16,
                        border: "1px solid rgba(0,0,0,0.06)",
                        textAlign: 'center'
                    }}
                >
                    <WarningOutlined style={{ fontSize: 64, color: '#faad14', marginBottom: 24 }} />
                    <Title level={3} style={{ color: '#1a1a1a', marginBottom: 16 }}>
                        Link Expired
                    </Title>
                    <Paragraph style={{ fontSize: 16, color: '#666', marginBottom: 8 }}>
                        This password reset link has expired on {tokenData.expiration}.
                    </Paragraph>
                    <Paragraph style={{ fontSize: 16, color: '#666', marginBottom: 24 }}>
                        For security reasons, reset links are only valid for a limited time. Please request a new one.
                    </Paragraph>
                    <Button
                        type="primary"
                        size="large"
                        href="/forgot-password"
                        style={{
                            height: 48,
                            borderRadius: 8,
                            fontSize: 16,
                            fontWeight: 600,
                            background: "#5B3721",
                            border: "none"
                        }}
                    >
                        Request New Link
                    </Button>
                </Card>
            </div>
        );
    }

    return (
        <div
            style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                minHeight: "100vh",
                background: "linear-gradient(135deg, #f5f7fa 0%, #e8ebf0 100%)",
                padding: "40px 20px"
            }}
        >
            <Card
                style={{
                    width: "100%",
                    maxWidth: 500,
                    boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
                    borderRadius: 16,
                    border: "1px solid rgba(0,0,0,0.06)"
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
                        <SafetyOutlined style={{ fontSize: 40, color: '#fff' }} />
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
                        Reset Your Password
                    </Title>
                    <Paragraph
                        style={{
                            fontSize: 16,
                            color: "#666",
                            marginBottom: 8
                        }}
                    >
                        Create a strong password to secure your account
                    </Paragraph>
                    {tokenData && (
                        <Text style={{ fontSize: 14, color: '#999' }}>
                            Resetting password for: <strong>{tokenData.email}</strong>
                        </Text>
                    )}
                </div>

                {/* Form Section */}
                <form onSubmit={handleSubmit(onHandleSubmit)}>
                    <Space orientation="vertical" size={20} style={{ width: "100%" }}>
                        <InputPropsHTML
                            label="New Password"
                            name="new_password"
                            register={register}
                            error={errors.new_password}
                            isRequired
                            type="password"
                            prefix={<LockOutlined />}
                        />

                        {/* Password Strength Indicator */}
                        {newPassword && (
                            <div style={{ marginTop: -8 }}>
                                <div style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    marginBottom: 8
                                }}>
                                    <Text style={{ fontSize: 13, color: '#666' }}>
                                        Password Strength:
                                    </Text>
                                    <Text style={{
                                        fontSize: 13,
                                        fontWeight: 600,
                                        color: passwordStrength.color
                                    }}>
                                        {passwordStrength.text}
                                    </Text>
                                </div>
                                <Progress
                                    percent={passwordStrength.strength}
                                    strokeColor={passwordStrength.color}
                                    showInfo={false}
                                    size="small"
                                />
                            </div>
                        )}

                        {/* Password Requirements */}
                        {newPassword && (
                            <Card
                                size="small"
                                style={{
                                    background: '#f9fafb',
                                    border: '1px solid #e8ebf0'
                                }}
                            >
                                <Text strong style={{ fontSize: 14, marginBottom: 12, display: 'block' }}>
                                    Password Requirements:
                                </Text>
                                <Space orientation="vertical" size={8} style={{ width: '100%' }}>
                                    {passwordRequirements.map((req, index) => (
                                        <div key={index} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                            {req.met ? (
                                                <CheckCircleOutlined style={{ color: '#52c41a', fontSize: 16 }} />
                                            ) : (
                                                <CloseCircleOutlined style={{ color: '#d9d9d9', fontSize: 16 }} />
                                            )}
                                            <Text style={{
                                                fontSize: 13,
                                                color: req.met ? '#52c41a' : '#999'
                                            }}>
                                                {req.text}
                                            </Text>
                                        </div>
                                    ))}
                                </Space>
                            </Card>
                        )}

                        <InputPropsHTML
                            label="Confirm New Password"
                            name="confirm_password"
                            register={register}
                            error={errors.confirm_password}
                            isRequired
                            type="password"
                            prefix={<LockOutlined />}
                        />

                        <Button
                            type="primary"
                            size="large"
                            htmlType="submit"
                            disabled={mutation.isPending}
                            style={{
                                height: 48,
                                borderRadius: 8,
                                fontSize: 16,
                                fontWeight: 600,
                                background: "#5B3721",
                                width: '100%',
                                marginTop: 8,
                                border: "none"
                            }}
                        >
                            {mutation.isPending ? (
                                <><Spin size="small" style={{ marginRight: 8 }} /> Resetting Password...</>
                            ) : (
                                "Reset Password"
                            )}
                        </Button>

                        <div style={{ textAlign: "center", marginTop: 16 }}>
                            <Text style={{ color: "#666", fontSize: 14 }}>
                                Remember your password?{" "}
                            </Text>
                            <Button
                                type="link"
                                href="/login"
                                style={{
                                    padding: 0,
                                    height: "auto",
                                    fontWeight: 600,
                                    color: "#5B3721"
                                }}
                            >
                                Back to Login
                            </Button>
                        </div>
                    </Space>
                </form>

                <Card
                    size="small"
                    style={{
                        marginTop: 24,
                        background: '#fff9e6',
                        border: '1px solid #ffe58f'
                    }}
                >
                    <div style={{ display: 'flex', gap: 12 }}>
                        <SafetyOutlined style={{ color: '#faad14', fontSize: 18, marginTop: 2 }} />
                        <div>
                            <Text strong style={{ fontSize: 14, display: 'block', marginBottom: 4 }}>
                                Security Tip
                            </Text>
                            <Text style={{ fontSize: 13, color: '#666' }}>
                                Use a unique password that you don{"'"}t use for other accounts. Consider using a password manager.
                            </Text>
                        </div>
                    </div>
                </Card>
            </Card>
        </div>
    )
}