"use client";

import React, { useEffect, useState } from "react";
import { Avatar, Button, Upload, message } from "antd";
import { PlusOutlined, LoadingOutlined } from "@ant-design/icons";
import { Controller, SubmitHandler } from "react-hook-form";
import Image from "next/image";

//components

//lib and hooks
import useFormMutation from "@/lib/hooks/useMutation";
import { getAccessToken } from "@/lib/util/accessToken";
import { ProfileAvatarFormField } from "@/lib/types";
import useFormHook from "@/lib/hooks/useFormHook";
import { ProfileAvatar } from "@/lib/validation/profile.validation";
import getLocalStorage from "@/lib/util/localStorage";
import useMounted from "@/lib/hooks/useMounted";
import SpinLoading from "@/lib/loading/loading";


interface Profile {
    profile_id: string;
    first_name: string;
    last_name: string;
    image_url: string;
}

interface LocalData {
    user_id: string
    Profile?: Profile
}

export default function AvatarPage() {


    const mounted = useMounted()
    const [localData, setLocalData] = useState<LocalData | null>(null)
    const [authorization] = useState<string | null>(getAccessToken)
    const [preview, setPreview] = useState<string>("");
    const [isEditing, setIsEditing] = useState<boolean>()
    const [loading, setLoading] = useState(false);


    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setLocalData(getLocalStorage())
    }, [])


    const { handleSubmit, control } = useFormHook({
        schema: ProfileAvatar
    })

    const mutation = useFormMutation<FormData, ProfileAvatarFormField>({
        key: ["AvatarUpload", localData?.Profile?.profile_id],
        method: "PATCH",
        url: `users/profile/updateAvatar/${localData?.Profile?.profile_id}`,
        headers: {
            "x-api-version": process.env.NEXT_PUBLIC_X_API_VERSION,
            "x-api-key": process.env.NEXT_PUBLIC_X_API_KEY,
            Authorization: `Bearer ${authorization}`,
        },
    })

    const beforeUpload = (file: File) => {
        const isValidType =
            ["image/jpeg", "image/png", "image/webp"].includes(file.type);
        const isValidSize = file.size / 1024 / 1024 < 2;

        if (!isValidType) message.error("Only JPG/PNG/WebP images allowed");
        if (!isValidSize) message.error("Image must be smaller than 2MB");
    };

    const onHandleSubmit: SubmitHandler<ProfileAvatarFormField> = async (data) => {

        if (!data?.avatar) {
            message.error("Please select an avatar");
            return;
        }

        try {
            const formData = new FormData();
            formData.append("avatar", data?.avatar)
            setLoading(true)

            mutation.mutate(formData, {
                onSuccess: () => {
                    message.success("Avatar updated successfully");
                    setLoading(false)
                },
                onError: () => {
                    message.error("There is something wrong while updating");
                    setLoading(false)
                }
            })
        } catch (error) {

            console.log("There is something wrong while creating: ", error)
            setLoading(false)
        }
    };


    const currentAvatar = localData?.Profile?.image_url

    if (!mounted) {
        return (
            <SpinLoading />
        );
    }

    return (
        <form onSubmit={handleSubmit(onHandleSubmit)}>
            {!isEditing && currentAvatar && (
                <div style={{ textAlign: "center" }}>
                    <Avatar
                        shape="square"
                        src={currentAvatar}
                        size={100}
                    />

                    <div style={{ marginTop: 16 }}>
                        <Button style={{ width: "100px" }} type="default" onClick={() => setIsEditing(true)}>
                            Change Avatar
                        </Button>
                    </div>
                </div>
            )}

            {isEditing && (
                <>
                    <Controller
                        name="avatar"
                        control={control}
                        rules={{ required: true }}
                        render={({ field }) => (
                            <Upload
                                listType="picture-card"
                                showUploadList={false}
                                beforeUpload={beforeUpload}
                                onChange={(info) => {
                                    const file = info.file.originFileObj as File;
                                    field.onChange(file);

                                    const reader = new FileReader();
                                    reader.onload = () => setPreview(reader.result as string);
                                    reader.readAsDataURL(file);
                                }}
                            >
                                {preview ? (
                                    <Avatar size={60} src={preview} alt="" />
                                ) : (
                                    <div>
                                        {loading ? <LoadingOutlined /> : <PlusOutlined />}
                                        <div style={{ marginTop: 8 }}>Upload</div>
                                    </div>
                                )}
                            </Upload>
                        )}
                    />

                    <div style={{ marginTop: 16, display: "flex", gap: 8 }}>
                        <Button type="primary" htmlType="submit" loading={loading}>
                            Save Avatar
                        </Button>

                        <Button
                            onClick={() => {
                                setIsEditing(false);
                                setPreview("");
                            }}
                        >
                            Cancel
                        </Button>
                    </div>
                </>
            )}
        </form>
    );
}
