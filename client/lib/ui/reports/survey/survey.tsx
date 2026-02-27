/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import Image, { StaticImageData } from "next/image";
import { Radio, Button, Card, message, Space, Result, Typography } from "antd";
import { Controller, SubmitHandler } from "react-hook-form";
import { useParams } from "next/navigation";
import { CheckCircleOutlined } from "@ant-design/icons";



const { Title, Paragraph } = Typography

// components
import TextareaHTML from "@/components/textarea";

// publics
import angry from "@/public/emoji/angry.png";
import sad from "@/public/emoji/sad.png";
import happy from "@/public/emoji/happy.png";
import excellent from "@/public/emoji/excellent.png";
import neutral from "@/public/emoji/neutral.png";

// lib & hooks
import useFormMutation from "@/lib/hooks/useMutation";
import useFormHook from "@/lib/hooks/useFormHook";
import { SurveyFormField } from "@/lib/types";
import { PrimaryFont } from "@/lib/typography";
import { SurveySchema } from "@/lib/validation/survey.validation";
import { useGetSurveyId } from "@/lib/hooks/form/survey/survey.query";
import useMounted from "@/lib/hooks/useMounted";
import SpinLoading from "@/lib/loading/loading";

type EmojiKey = "angry" | "sad" | "neutral" | "happy" | "excellent";

const staffTherapistMap: Record<EmojiKey, string> = {
    angry: "Strongly Disagree",
    sad: "Disagree",
    neutral: "Neutral",
    happy: "Agree",
    excellent: "Strongly Agree",
};

const satisfactionMap: Record<EmojiKey, string> = {
    angry: "Very Dissatisfied",
    sad: "Dissatisfied",
    neutral: "Neutral",
    happy: "Satisfied",
    excellent: "Very Satisfied",
};

const recommendMap: Record<EmojiKey, string> = {
    angry: "Very Unlikely",
    sad: "Unlikely",
    neutral: "Neutral",
    happy: "Likely",
    excellent: "Most Likely",
};


export default function SurveyForm() {
    const params = useParams();

    const mounted = useMounted();

    const { data } = useGetSurveyId({
        survey_id: String(params.id ?? "")
    })

    const customEmojis: Record<EmojiKey, StaticImageData> = {
        angry,
        sad,
        neutral,
        happy,
        excellent,
    };

    const { handleSubmit, errors, register, control } = useFormHook({
        schema: SurveySchema,
        defaultValues: {
            comments: "",
            heard_about_us: "",
            therapist_feedback: "" as EmojiKey,
            cleanliness_rating: "" as EmojiKey,
            overall_satisfaction: "" as EmojiKey,
            recommend_likelihood: "" as EmojiKey,
            staff_feedback: "" as EmojiKey,
        },
    });

    const mutation = useFormMutation<SurveyFormField>({
        key: ["Surveyform", params.id],
        method: "PUT",
        url: `surveys/createSurvey/${params.id}`,
    });

    const onHandleSubmit: SubmitHandler<SurveyFormField> = (data) => {
        mutation.mutate(
            {
                comments: data.comments,
                heard_about_us: data.heard_about_us,
                staff_feedback: staffTherapistMap[data.staff_feedback as EmojiKey],
                therapist_feedback: staffTherapistMap[data.therapist_feedback as EmojiKey],
                cleanliness_rating: satisfactionMap[data.cleanliness_rating as EmojiKey],
                overall_satisfaction: satisfactionMap[data.overall_satisfaction as EmojiKey],
                recommend_likelihood: recommendMap[data.recommend_likelihood as EmojiKey],
            },
            {
                onSuccess: () => {
                    message.success("Thank you for completing the survey!");
                    setTimeout(() => window.close(), 1000);
                },
                onError: (err) => {
                    console.log(err)
                    message.error("There is something error while performing the action")
                }
            }
        );
    };

    const renderEmojiGroup = (field: any) => (
        <Radio.Group
            {...field}
            value={field.value}
            onChange={(e) => field.onChange(e.target.value)}
            style={{ display: "flex", justifyContent: "space-between", padding: "0 90px" }}
        >
            {(Object.keys(customEmojis) as EmojiKey[]).map((v) => (
                <Radio.Button key={v} value={v} style={{ border: "none", background: "transparent" }}>
                    <Image
                        src={customEmojis[v]}
                        alt={v}
                        width={42}
                        height={42}
                        style={{
                            opacity: field.value === v ? 1 : 0.35,
                            filter: field.value === v ? "none" : "grayscale(100%)",
                        }}
                    />
                </Radio.Button>
            ))}
        </Radio.Group>
    );


    if (data?.data.status === "COMPLETED") {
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
                        title={<Title className={PrimaryFont.className} level={2} style={{ marginBottom: '1rem' }}>Survey Completed Successfully</Title>}
                        subTitle={
                            <Space orientation="vertical" size="large" style={{ width: '100%' }}>
                                <Paragraph style={{ fontSize: '1.125rem', color: '#6b7280', marginBottom: 0 }}>
                                    Thank you for your participation.
                                </Paragraph>
                            </Space>
                        }
                        extra={[
                            <Button
                                className={PrimaryFont.className}
                                onClick={() => {
                                    window.close()
                                }}
                                style={{
                                    paddingInline: 22,
                                    borderRadius: 5,
                                    height: 45,
                                    fontSize: 16,
                                    fontWeight: "bold",
                                    background: "#5B3721"
                                }}
                                type="primary"
                                key="close"
                            >
                                Close
                            </Button>
                        ]}
                    />
                </Card>
            </div>
        )
    }

    if (!mounted) return <SpinLoading />

    return (
        <div
            style={{
                padding: "40px 20px",
                width: "100%",
                margin: "auto",
                background: "#f0f2f5",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
            }}
        >
            <Card
                title={
                    <Space
                        align="center"
                        style={{ display: "flex", flexDirection: "column", marginTop: 10, marginBottom: 25 }}
                    >
                        <Image src="/logo.png" height={150} width={250} alt="" />
                        <span className={PrimaryFont.className} style={{ fontSize: "14px" }}>
                            We value your opinion! Please share your thoughts about our service.
                        </span>
                    </Space>
                }
                style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.1)", width: "650px", height: "auto", padding: 10 }}
            >
                <form onSubmit={handleSubmit(onHandleSubmit)} style={{ width: "100%" }}>
                    <Space size={25} style={{ width: "100%" }} orientation="vertical">
                        {/* Heard About Us */}
                        <Controller
                            name="heard_about_us"
                            control={control}
                            render={({ field }) => (
                                <Space orientation="vertical" style={{ width: "100%" }}>
                                    <div style={{ display: "flex", gap: 5 }}>
                                        <label>How did you hear about us?</label>
                                        <span style={{ color: "red" }}>*</span>
                                    </div>
                                    {errors.heard_about_us && (
                                        <span style={{ color: "red", fontSize: 12 }}>{errors.heard_about_us?.message}</span>
                                    )}
                                    <Radio.Group {...field} value={field.value} onChange={(e) => field.onChange(e.target.value)}>
                                        <Space orientation="vertical">
                                            <Radio className={PrimaryFont.className} value="social-media">
                                                Social Media
                                            </Radio>
                                            <Radio className={PrimaryFont.className} value="search-engine">
                                                Search Engine
                                            </Radio>
                                            <Radio className={PrimaryFont.className} value="friend">
                                                Friend or Family
                                            </Radio>
                                            <Radio className={PrimaryFont.className} value="advertisement">
                                                Advertisement
                                            </Radio>
                                            <Radio className={PrimaryFont.className} value="other">
                                                Other
                                            </Radio>
                                        </Space>
                                    </Radio.Group>
                                </Space>
                            )}
                        />

                        {/* Staff Feedback */}
                        <Controller
                            name="staff_feedback"
                            control={control}
                            render={({ field }) => (
                                <Space orientation="vertical" style={{ marginBottom: 20, width: "100%" }}>
                                    <div style={{ display: "flex", gap: 5 }}>
                                        <label>Our staff was welcoming, professional, and attentive.</label>
                                        <span style={{ color: "red" }}>*</span>
                                    </div>
                                    {errors.staff_feedback && (
                                        <span style={{ color: "red", fontSize: 12 }}>{errors.staff_feedback?.message}</span>
                                    )}
                                    {renderEmojiGroup(field)}
                                </Space>
                            )}
                        />

                        {/* Therapist Feedback */}
                        <Controller
                            name="therapist_feedback"
                            control={control}
                            render={({ field }) => (
                                <Space orientation="vertical" style={{ marginBottom: 20, width: "100%" }}>
                                    <div style={{ display: "flex", gap: 5 }}>
                                        <label>The therapist demonstrated skill and expertise.</label>
                                        <span style={{ color: "red" }}>*</span>
                                    </div>
                                    {errors.therapist_feedback && (
                                        <span style={{ color: "red", fontSize: 12 }}>{errors.therapist_feedback?.message}</span>
                                    )}
                                    {renderEmojiGroup(field)}
                                </Space>
                            )}
                        />
                        {/* Therapist Feedback */}
                        <Controller
                            name="cleanliness_rating"
                            control={control}
                            render={({ field }) => (
                                <Space orientation="vertical" style={{ marginBottom: 20, width: "100%" }}>
                                    <div style={{ display: "flex", gap: 5 }}>
                                        <label>The therapist demonstrated skill and expertise.</label>
                                        <span style={{ color: "red" }}>*</span>
                                    </div>
                                    {errors.cleanliness_rating && (
                                        <span style={{ color: "red", fontSize: 12 }}>{errors.cleanliness_rating?.message}</span>
                                    )}
                                    {renderEmojiGroup(field)}
                                </Space>
                            )}
                        />

                        {/* Overall Satisfaction */}
                        <Controller
                            name="overall_satisfaction"
                            control={control}
                            render={({ field }) => (
                                <Space orientation="vertical" style={{ marginBottom: 20, width: "100%" }}>
                                    <div style={{ display: "flex", gap: 5 }}>
                                        <label>Overall, how satisfied were you with your experience?</label>
                                        <span style={{ color: "red" }}>*</span>
                                    </div>
                                    {errors.overall_satisfaction && (
                                        <span style={{ color: "red", fontSize: 12 }}>{errors.overall_satisfaction?.message}</span>
                                    )}
                                    {renderEmojiGroup(field)}
                                </Space>
                            )}
                        />

                        {/* Recommend Likelihood */}
                        <Controller
                            name="recommend_likelihood"
                            control={control}
                            render={({ field }) => (
                                <Space orientation="vertical" style={{ marginBottom: 20, width: "100%" }}>
                                    <div style={{ display: "flex", gap: 5 }}>
                                        <label>How likely are you to recommend our spa / hotel to others?</label>
                                        <span style={{ color: "red" }}>*</span>
                                    </div>
                                    {errors.recommend_likelihood && (
                                        <span style={{ color: "red", fontSize: 12 }}>{errors.recommend_likelihood?.message}</span>
                                    )}
                                    {renderEmojiGroup(field)}
                                </Space>
                            )}
                        />

                        {/* Comments */}
                        <TextareaHTML label="Any feedback to improve your next visit or other concerns?" name="comments" register={register} rows={3} />

                        <Button type="primary" htmlType="submit" size="large" block style={{ width: "100%", height: "48px", fontSize: "16px" }}>
                            Submit Survey
                        </Button>
                    </Space>
                </form>

                <Space style={{ marginTop: 10, width: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <span style={{ fontSize: 14 }} className={PrimaryFont.className}>
                        Visit our website: www.asianmassageph.com
                    </span>
                </Space>
            </Card>
        </div>
    );
}
