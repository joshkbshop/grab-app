"use client";

import { Card, Space, Flex, Typography, Row, Col } from "antd";
import { useRouter } from "next/navigation";
import Image from 'next/image'
import { UserOutlined, TeamOutlined } from "@ant-design/icons";

const { Title, Text } = Typography;


//component

//lib & hooks
import useMounted from "@/lib/hooks/useMounted";
import SpinLoading from "@/lib/loading/loading";
import { PrimaryFont } from "@/lib/typography";

export default function AuthPage() {

    const mounted = useMounted();
    const router = useRouter();

    const cardStyle = {
        borderRadius: 12,
        transition: 'all 0.3s ease',
        cursor: 'pointer',
        border: '2px solid #f0f0f0',
    };

    const iconStyle = {
        fontSize: 38,
        marginBottom: 16,
    };


    const handleClientClick = () => {
        router.push("/auth/register/client")
    }


    const handleTherapistClick = () => {
        router.push("/auth/register/therapist")
    }

    if (!mounted) {
        return (
            <SpinLoading />
        );
    }
    return (
        <div style={{ height: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 40, margin: "0 auto", background: "rgb(240, 242, 245)" }}>
            <Space wrap orientation="vertical" size="large" style={{ width: "100%" }}>

                <Flex orientation="vertical" align="center" justify="center" gap={25} wrap>
                    <Image src={"/logo.png"} height={200} width={350} alt="" />
                    <Title level={2} style={{ textAlign: "center", margin: 0 }}>
                        <span className={PrimaryFont.className}>
                            Choose how you want to continue</span>
                    </Title>
                    <Flex style={{ margin: 0 }} gap={20} justify="center" align="center" wrap="wrap">
                        <Text type="secondary" style={{ textAlign: "center", fontSize: 16, margin: 0 }}>
                            Select whether you are signing up as a client or a therapist
                        </Text>
                    </Flex>

                    <Row gutter={[32, 32]} justify="center">
                        <Col xs={24} sm={24} md={12} lg={10}>
                            <Card
                                hoverable
                                style={cardStyle}
                                onClick={handleClientClick}
                                styles={{
                                    body: { padding: '40px 32px' }
                                }}
                            >
                                <Space orientation="vertical" size="middle" style={{ width: '100%', textAlign: 'center' }}>
                                    <UserOutlined style={{ ...iconStyle, color: '#1890ff' }} />
                                    <Title level={3} style={{ margin: 0 }}>Client</Title>
                                    <Text type="secondary" style={{ fontSize: 16 }}>
                                        Find therapists, book sessions, and manage your appointments.
                                    </Text>
                                </Space>
                            </Card>
                        </Col>

                        <Col xs={24} sm={24} md={12} lg={10}>
                            <Card
                                hoverable
                                style={cardStyle}
                                onClick={handleTherapistClick}
                                styles={{
                                    body: { padding: '40px 32px' }
                                }}
                            >
                                <Space orientation="vertical" size="middle" style={{ width: '100%', textAlign: 'center' }}>
                                    <TeamOutlined style={{ ...iconStyle, color: '#52c41a' }} />
                                    <Title level={3} style={{ margin: 0 }}>Therapist</Title>
                                    <Text type="secondary" style={{ fontSize: 16 }}>
                                        Offer therapy services, manage clients, and schedule sessions.
                                    </Text>
                                </Space>
                            </Card>
                        </Col>
                    </Row>
                </Flex>
            </Space>
        </div>
    );
}
