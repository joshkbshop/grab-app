/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from "react";
import {
    Card,
    Typography,
    Space,
    Button,
    message,
    Spin,
    Progress,
} from "antd";
import {
    LeftOutlined,
    RightOutlined,
    UserOutlined,
    MailOutlined,
    PhoneOutlined,
    HomeOutlined,
    CheckCircleFilled,
    FileTextOutlined,
    LoginOutlined,
} from "@ant-design/icons";
import { SubmitHandler } from "react-hook-form";

const { Title, Paragraph, Text } = Typography;

//component
import InputPropsHTML from "@/components/input";
import Fileupload from "@/components/upload";
import SelectRHF from "@/components/select";

//lib & hook
import useFormHook from "@/lib/hooks/useFormHook";
import useFormMutation from "@/lib/hooks/useMutation";
import { TherapistSchema } from "@/lib/validation/auth.valdation";
import { ApplicationFormField, RegisterTherapistFormField } from "@/lib/types";
import { PrimaryFont } from "@/lib/typography";
import SpinLoading from "@/lib/loading/loading";
import { ApplicationSchema } from "@/lib/validation/application.validation";

export default function TherapistRegister() {
    const [current, setCurrent] = useState(0);

    const steps = [
        { title: "Personal Info", icon: <UserOutlined /> },
        { title: "Documents", icon: <FileTextOutlined /> },
        { title: "Address", icon: <HomeOutlined /> }
    ];

    const { register, control, handleSubmit, errors, trigger } = useFormHook({
        schema: ApplicationSchema,
        defaultValues: {
            gender: "",
            email: "",
            first_name: "",
            last_name: "",
            phone: "",
            address_line1: "",
            address_line2: "",
            province: "",
            city: "",
            zip_code: "",
            remarks: "",
            resume_type: "",
            resume: undefined as unknown as any,
            certificates: []
        }
    });

    const mutation = useFormMutation<ApplicationFormField>({
        key: ["TherapistRegistration"],
        method: "POST",
        url: "applications/createApplications",
        isMultipart: true
    });

    const onHandleSubmit: SubmitHandler<ApplicationFormField> = (data) => {
        mutation.mutate({
            address_line1: data.address_line1,
            address_line2: data.address_line2,

            city: data.city,
            province: data.province,
            first_name: data.first_name,
            last_name: data.last_name,
            email: data.email,
            gender: data.gender,
            phone: data.phone,
            zip_code: data.zip_code,
            certificates: data.certificates,
            remarks: data.remarks,
            resume: data.resume,
            resume_type: data.resume_type
        }, {
            onSuccess() {
                message.success("Application submitted successfully! We'll review it shortly.")
            },
            onError: () => {
                message.error("Something went wrong. Please try again.")
            }
        });
    };

    const handleNext = async () => {
        const stepFields: Record<number, Array<keyof RegisterTherapistFormField>> = {
            0: ["first_name", "last_name", "email", "phone", "gender"],
            1: ["resume", "certificates"],
            2: ["address_line_1", "address_line_2", "city", "province", "zip_code"],
        };

        const valid = await trigger(stepFields[current] as any);

        if (valid) setCurrent(current + 1);
        else message.error("Please fill in all required fields correctly");
    };

    const handlePrev = () => setCurrent((prev) => prev - 1);

    const renderStepContent = () => {
        switch (current) {
            case 0:
                return (
                    <Space orientation="vertical" size={20} style={{ width: "100%" }}>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                            <InputPropsHTML
                                label="First Name"
                                name="first_name"
                                register={register}
                                error={errors.first_name}
                                isRequired
                                prefix={<UserOutlined />}
                            />
                            <InputPropsHTML
                                label="Last Name"
                                name="last_name"
                                register={register}
                                error={errors.last_name}
                                isRequired
                                prefix={<UserOutlined />}
                            />
                        </div>
                        <InputPropsHTML
                            label="Email Address"
                            name="email"
                            register={register}
                            error={errors.email}
                            isRequired
                            prefix={<MailOutlined />}
                        />
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                            <InputPropsHTML
                                label="Phone Number"
                                name="phone"
                                register={register}
                                error={errors.phone}
                                isRequired
                                prefix={<PhoneOutlined />}
                            />
                            <SelectRHF
                                label="Gender"
                                name="gender"
                                control={control}
                                error={errors.gender}
                                isRequired
                                options={[
                                    { label: "Male", value: "MALE" },
                                    { label: "Female", value: "FEMALE" },
                                    { label: "Prefer not to say", value: "-" },
                                ]}
                            />
                        </div>
                    </Space>
                );

            case 1:
                return (
                    <Space orientation="vertical" size={20} style={{ width: "100%" }}>
                        <Fileupload
                            label="Resume Upload"
                            name="resume"
                            control={control}
                            accept=".pdf"
                            isRequired
                        />
                        <Fileupload
                            label="Certificate Upload"
                            name="certificates"
                            control={control}
                            accept=".png,.jpg,.jpeg"
                            multiple={true}
                            isRequired
                        />
                    </Space>
                );

            case 2:
                return (
                    <Space orientation="vertical" size={20} style={{ width: "100%" }}>
                        <InputPropsHTML
                            label="Address Line 1"
                            name="address_line1"
                            register={register}
                            error={errors.address_line1}
                            isRequired
                            prefix={<HomeOutlined />}
                        />
                        <InputPropsHTML
                            label="Address Line 2"
                            name="address_line2"
                            register={register}
                            error={errors.address_line2}
                            isRequired={false}
                            prefix={<HomeOutlined />}
                        />
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                            <InputPropsHTML
                                label="City"
                                name="city"
                                register={register}
                                error={errors.city}
                                isRequired
                                prefix={<HomeOutlined />}
                            />
                            <InputPropsHTML
                                label="Province"
                                name="province"
                                register={register}
                                error={errors.province}
                                isRequired
                                prefix={<HomeOutlined />}
                            />
                        </div>
                        <InputPropsHTML
                            label="Zipcode"
                            name="zip_code"
                            register={register}
                            error={errors.zip_code}
                            isRequired
                            prefix={<HomeOutlined />}
                        />
                    </Space>
                );

            default:
                return null;
        }
    };

    if (mutation.isPending) {
        return <SpinLoading />
    }

    const progressPercent = ((current + 1) / steps.length) * 100;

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
                    maxWidth: 750,
                    boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
                    borderRadius: 16,
                    border: "1px solid rgba(0,0,0,0.06)"
                }}
            >
                {/* Header Section */}
                <div style={{ marginBottom: 32 }}>
                    <Title
                        className={PrimaryFont.className}
                        level={2}
                        style={{
                            textAlign: "center",
                            marginBottom: 8,
                            color: "#1a1a1a",
                            fontSize: 32,
                            fontWeight: 700
                        }}
                    >
                        Therapist Application
                    </Title>
                    <Paragraph
                        style={{
                            fontSize: 16,
                            textAlign: "center",
                            color: "#666",
                            marginBottom: 16
                        }}
                    >
                        Create your profile and start connecting with clients who need your expertise.
                    </Paragraph>
                    <div style={{ textAlign: "center" }}>
                        <Text style={{ color: "#666", fontSize: 14 }}>
                            Already have an account?{" "}
                        </Text>
                        <Button
                            type="link"
                            icon={<LoginOutlined />}
                            href="/auth/login"
                            style={{
                                padding: 0,
                                height: "auto",
                                fontWeight: 600,
                                color: "#5B3721"
                            }}
                        >
                            Return to Login
                        </Button>
                    </div>
                </div>

                {/* Progress Section */}
                <div style={{ marginBottom: 32 }}>
                    <div style={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        marginBottom: 16,
                        gap: 40
                    }}>
                        {steps.map((step, index) => (
                            <div
                                key={index}
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    position: "relative",
                                    flex: 2,
                                }}
                            >
                                <div style={{
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "center",
                                    zIndex: 2,
                                    background: "#fff",
                                    paddingRight: index < steps.length - 1 ? 16 : 0
                                }}>
                                    <div style={{
                                        width: 48,
                                        height: 48,
                                        borderRadius: "50%",
                                        background: index < current ? "#5B3721" : index === current ? "#5B3721" : "#e0e0e0",
                                        color: "#fff",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        fontSize: 20,
                                        fontWeight: "bold",
                                        transition: "all 0.3s ease",
                                        border: index === current ? "3px solid #8B5A3C" : "none"
                                    }}>
                                        {index < current ? <CheckCircleFilled /> : step.icon}
                                    </div>
                                    <Text style={{
                                        marginTop: 8,
                                        fontSize: 14,
                                        fontWeight: index === current ? 600 : 400,
                                        color: index <= current ? "#5B3721" : "#999"
                                    }}>
                                        {step.title}
                                    </Text>
                                </div>
                                {index < steps.length - 1 && (
                                    <div style={{
                                        flex: 1,
                                        height: 3,
                                        background: index < current ? "#5B3721" : "#e0e0e0",
                                        marginLeft: -8,
                                        marginRight: 8,
                                        transition: "all 0.3s ease"
                                    }} />
                                )}
                            </div>
                        ))}
                    </div>

                    <Progress
                        percent={progressPercent}
                        strokeColor="#5B3721"
                        showInfo={false}
                        style={{ marginBottom: 8 }}
                    />
                    <Text style={{ color: "#666", fontSize: 13 }}>
                        Step {current + 1} of {steps.length}
                    </Text>
                </div>

                {/* Form Section */}
                <form onSubmit={handleSubmit(onHandleSubmit)}>
                    <div style={{
                        minHeight: 400,
                        marginBottom: 24
                    }}>
                        {renderStepContent()}
                    </div>

                    {/* Navigation Buttons */}
                    <div
                        style={{
                            display: "flex",
                            justifyContent: "space-between",
                            gap: 16,
                            marginTop: 32,
                            paddingTop: 24,
                            borderTop: "1px solid #f0f0f0"
                        }}
                    >
                        <Button
                            size="large"
                            onClick={handlePrev}
                            disabled={current === 0}
                            icon={<LeftOutlined />}
                            style={{
                                height: 48,
                                borderRadius: 8,
                                fontSize: 16,
                                fontWeight: 600,
                                flex: 1,
                                border: "2px solid #e0e0e0"
                            }}
                        >
                            Previous
                        </Button>

                        {current < steps.length - 1 ? (
                            <Button
                                type="primary"
                                size="large"
                                onClick={handleNext}
                                style={{
                                    height: 48,
                                    borderRadius: 8,
                                    fontSize: 16,
                                    fontWeight: 600,
                                    background: "#5B3721",
                                    flex: 1,
                                    border: "none"
                                }}
                            >
                                Next <RightOutlined />
                            </Button>
                        ) : (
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
                                    flex: 1,
                                    border: "none"
                                }}
                            >
                                {mutation.isPending ? (
                                    <><Spin size="small" style={{ marginRight: 8 }} /> Submitting...</>
                                ) : (
                                    "Submit Application"
                                )}
                            </Button>
                        )}
                    </div>
                </form>
            </Card>
        </div>
    );
}