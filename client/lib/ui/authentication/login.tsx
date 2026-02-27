/* eslint-disable react-hooks/set-state-in-effect */
"use client"

import { Card, Space, Button, Spin, message, Typography, Grid } from 'antd';
import { LockOutlined, MailOutlined, UserOutlined } from '@ant-design/icons';
import { SubmitHandler } from 'react-hook-form';
import Link from 'next/link'
import { AxiosError } from "axios";
import { useRouter } from 'next/navigation'
import store from 'store2';
import cookies from 'cookies-next'
import Image from 'next/image'


const { useBreakpoint } = Grid

//component
import InputProps from '@/components/input';

//lib & hook
import useFormMutation from '@/lib/hooks/useMutation';
import useFormHook from '@/lib/hooks/useFormHook';
import { Login } from '@/lib/interface/auth.login';
import { AuthFormField } from '@/lib/types/index';
import { AuthSchema } from '@/lib/validation/auth.valdation';
import useMounted from '@/lib/hooks/useMounted';
import SpinLoading from '@/lib/loading/loading';
import { PrimaryFont } from '@/lib/typography';

const { Title, Paragraph, Text } = Typography;

export default function LoginPage() {
    const router = useRouter();
    const mounted = useMounted();
    const screen = useBreakpoint();

    const { errors, register, handleSubmit } = useFormHook({
        schema: AuthSchema,
        defaultValues: {
            email: "",
            password: ""
        }
    });

    const mutation = useFormMutation<{ email: string, password: string }>({
        key: ["Login"],
        method: "POST",
        url: "auth/login",
    });

    const onHandleSubmit: SubmitHandler<AuthFormField> = async (data) => {
        try {
            const result = await mutation.mutateAsync({
                email: data.email,
                password: data.password,
            }) as Login;

            const settings = result.data.Role?.Permission?.map((p: { name: string }) => p.name) || [];

            store.set("data", {
                user_id: result.data.user_id,
                email: result.data.email,
                Profile: {
                    profile_id: result.data.Profile?.profile_id,
                    first_name: result.data.Profile?.first_name || "",
                    last_name: result.data.Profile?.last_name || "",
                    image_url: result.data.Profile?.Media?.url || ""
                },
                Settings: {
                    name: result.data.Role?.name || "",
                    settings,
                },
            });

            cookies.setCookie("access_token", result.token)

            message.success("Login successful! Redirecting...");

            setTimeout(() => {
                router.push("/dashboard/overview");
            }, 500);

            console.log(result);
        } catch (err) {
            const axiosError = err as AxiosError<{ message: string }>;
            if (axiosError.response?.data?.message) {
                message.error(axiosError.response.data.message);
            } else {
                console.log(err)
                message.error("Something went wrong. Please try again.");
            }
        }
    };

    if (!mounted) {
        return <SpinLoading />
    }

    return (
        <div
            style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                minHeight: "100vh",
                padding: "40px 20px"
            }}
        >
            <Card
                style={{
                    width: screen.lg ? 600 : 460,
                    border: "none",
                    borderRadius: 16,
                }}
            >
                {/* Logo Section */}
                <div style={{
                    display: 'flex',
                    justifyContent: 'center',
                    marginBottom: 32
                }}>
                    <Image
                        src="/logo.png"
                        height={150}
                        width={250}
                        alt="Logo"
                        style={{ objectFit: 'contain' }}
                    />
                </div>

                {/* Header Section */}
                <div style={{ textAlign: 'center', marginBottom: 32 }}>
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
                        Welcome Back
                    </Title>
                    <Paragraph style={{
                        fontSize: 16,
                        color: "#666",
                        marginBottom: 0
                    }}>
                        Sign in to continue to your account
                    </Paragraph>
                </div>

                <form onSubmit={handleSubmit(onHandleSubmit)}>
                    <Space orientation='vertical' size={20} style={{ width: '100%' }}>
                        <InputProps
                            label='Email Address'
                            name='email'
                            register={register}
                            isRequired={true}
                            error={errors.email}
                            prefix={<MailOutlined />}
                            type='text'
                        />
                        <InputProps
                            label='Password'
                            name='password'
                            register={register}
                            isRequired={true}
                            error={errors.password}
                            prefix={<LockOutlined />}
                            type='password'
                        />

                        <div style={{
                            display: "flex",
                            justifyContent: "flex-end",
                            marginTop: -8
                        }}>
                            <Link
                                href="/auth/forgot_password"
                                style={{
                                    fontSize: 14,
                                    color: "#5B3721",
                                    fontWeight: 600,
                                    textDecoration: 'none'
                                }}
                            >
                                Forgot password?
                            </Link>
                        </div>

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
                                marginTop: 8,
                                border: "none",
                                color: "#fff"
                            }}
                        >
                            {mutation.isPending ? (
                                <>
                                    <Spin size="small"
                                        styles={{ indicator: { color: "#ffff" } }}
                                        style={{ marginRight: 8, color: "#fff" }} /> Signing in...
                                </>
                            ) : (
                                "Sign In"
                            )}
                        </Button>

                        <div style={{
                            textAlign: 'center',
                            marginTop: 8,
                            paddingTop: 24,
                            borderTop: '1px solid #f0f0f0'
                        }}>
                            <Text style={{ color: "#666", fontSize: 14 }}>
                                Don{"'"}t have an account?{" "}
                            </Text>
                            <Link
                                href="/auth/register"
                                style={{
                                    color: "#5B3721",
                                    fontWeight: 600,
                                    fontSize: 14,
                                    textDecoration: 'none'
                                }}
                            >
                                Register here
                            </Link>
                        </div>
                    </Space>
                </form>

                {/* Help Section */}
                <Card
                    size="small"
                    style={{
                        marginTop: 24,
                        background: '#f9fafb',
                        border: '1px solid #e8ebf0'
                    }}
                >
                    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                        <UserOutlined style={{ color: '#5B3721', fontSize: 18 }} />
                        <div>
                            <Text style={{ fontSize: 13, color: '#666' }}>
                                New to our platform? Choose your account type:
                            </Text>
                            <div style={{ marginTop: 8, display: 'flex', gap: 12 }}>
                                <Link
                                    href="/auth/register/client"
                                    style={{
                                        color: "#5B3721",
                                        fontSize: 13,
                                        fontWeight: 600,
                                        textDecoration: 'none'
                                    }}
                                >
                                    Client
                                </Link>
                                <Text style={{ color: '#d9d9d9' }}>|</Text>
                                <Link
                                    href="/auth/register/therapist"
                                    style={{
                                        color: "#5B3721",
                                        fontSize: 13,
                                        fontWeight: 600,
                                        textDecoration: 'none'
                                    }}
                                >
                                    Therapist
                                </Link>
                            </div>
                        </div>
                    </div>
                </Card>
            </Card>
        </div>
    );
}