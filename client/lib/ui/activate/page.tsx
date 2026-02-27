'use client'

import React, { useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Result, Button, Card, Typography, Space, message, Spin } from 'antd';
import { CheckCircleOutlined } from '@ant-design/icons';
import useFormMutation from '@/lib/hooks/useMutation';
import { PrimaryFont } from '@/lib/typography';

const { Title, Paragraph } = Typography;

function ActivationContent() {
    const params = useSearchParams();
    const router = useRouter();
    const token = params.get("token")?.toString();

    const mutation = useFormMutation({
        key: ["EmailActivation"],
        method: "PATCH",
        url: "users/activate_account",
        params: { token }
    });

    useEffect(() => {
        if (!token) return;

        mutation.mutate(undefined, {
            onSuccess: () => {
                message.success("User is activated");
            },
            onError: () => message.error("User activation failed")
        });
    }, [token]);

    const handleCloseWindow = () => {
        router.push("/auth/login");
    };

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem',
            backgroundColor: '#f0f2f5'
        }}>
            <Card style={{
                maxWidth: '600px',
                width: '100%',
                boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1), 0 10px 20px rgba(0, 0, 0, 0.05)',
                borderRadius: '12px'
            }}>
                <Result
                    icon={<CheckCircleOutlined style={{ color: '#52c41a', fontSize: '80px' }} />}
                    title={<Title level={2} style={{ marginBottom: '1rem' }}>Activation Successful!</Title>}
                    subTitle={
                        <Space orientation="vertical" size="large" style={{ width: '100%' }}>
                            <Paragraph style={{ fontSize: '1.125rem', color: '#6b7280', marginBottom: 0 }}>
                                Your account has been successfully activated. You{"'"}re all set to get started!
                            </Paragraph>
                        </Space>
                    }
                    extra={[
                        <Button
                            className={PrimaryFont.className}
                            style={{
                                paddingInline: 22,
                                borderRadius: 5,
                                height: 45,
                                fontSize: 16,
                                fontWeight: "bold",
                                background: "#5B3721"
                            }}
                            type="primary"
                            onClick={handleCloseWindow}
                            key="close"
                        >
                            Go Back to Login
                        </Button>
                    ]}
                />
            </Card>
        </div>
    );
}

export default function ActivationSuccessPage() {
    return (
        <Suspense fallback={<div style={{ display: 'flex', justifyContent: 'center', marginTop: 100 }}><Spin size="large" /></div>}>
            <ActivationContent />
        </Suspense>
    );
}
