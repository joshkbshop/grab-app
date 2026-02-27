"use client"

import React, { useEffect, useState } from 'react'
import { CheckCircleOutlined, ClockCircleOutlined, CloseCircleOutlined, MinusCircleOutlined, WarningOutlined } from '@ant-design/icons'
import { Avatar, Button, Card, Dropdown, Flex, MenuProps, message, Space } from 'antd'
import Security from './security'

//component
import InputPropsHTML from '@/components/input'

//lib & hook
import useFormHook from '@/lib/hooks/useFormHook'
import getLocalStorage from '@/lib/util/localStorage'
import { UserSchema } from '@/lib/validation/user.validation'
import { PrimaryFont } from '@/lib/typography'
import { getAccessToken } from '@/lib/util/accessToken'
import { useGetUserById } from '@/lib/hooks/form/user/user.query'
import useFormMutation from '@/lib/hooks/useMutation'
import { SubmitHandler } from 'react-hook-form'
import { ProfielStatusFormField } from '@/lib/types'
import { ProfileStatus } from '@/lib/validation/profile.validation'
import AvatarPage from './avatar'
import useSocket from '@/lib/hooks/useSocket'

type StatusKey =
    | "Available"
    | "Idle"
    | "Do_not_disturb"
    | "Offline";

const STATUS_MAP: Record<
    StatusKey,
    { label: string; icon: React.ReactNode }
> = {
    Available: {
        label: "Available",
        icon: <CheckCircleOutlined style={{ color: "#52c41a" }} />,
    },
    Idle: {
        label: "Idle",
        icon: <ClockCircleOutlined style={{ color: "#faad14" }} />,
    },
    Do_not_disturb: {
        label: "Do not disturb",
        icon: <MinusCircleOutlined style={{ color: "#ff4d4f" }} />,
    },
    Offline: {
        label: "Offline",
        icon: <CloseCircleOutlined style={{ color: "#8c8c8c" }} />,
    },
};

const items: MenuProps["items"] = [
    {
        key: "Available",
        label: "Available",
        icon: STATUS_MAP.Available.icon,
    },
    {
        key: "Idle",
        label: "Idle",
        icon: STATUS_MAP.Idle.icon,
    },
    {
        key: "Do_not_disturb",
        label: "Do not disturb",
        icon: STATUS_MAP.Do_not_disturb.icon,
    },
    {
        key: "Offline",
        label: "Offline",
        icon: STATUS_MAP.Offline.icon,
    },
];

export default function SettingsPage() {

    const [authorization] = useState<string | null>(getAccessToken())
    const socket = useSocket();
    const [windowWidth, setWindowWidth] = useState(typeof window !== "undefined" ? window.innerWidth : 1024);
    const users = getLocalStorage();

    const { data, refetch } = useGetUserById({
        user_id: String(users?.user_id ?? ""),
        authorization
    })


    const { handleSubmit, register, errors, } = useFormHook({
        schema: UserSchema,
        defaultValues: {
            password: ""
        }
    })
    const { handleSubmit: HandleSubmitStatus, setValue, watch } = useFormHook({
        schema: ProfileStatus,
    })

    const currentStatus = watch("status") as StatusKey | undefined;

    const mutation = useFormMutation<ProfielStatusFormField>({
        key: ["ProfileStatus", data?.data.Profile.profile_id],
        method: "PATCH",
        url: `users/profile/updateProfielStatus/${data?.data.Profile.profile_id}`,
        headers: {
            "x-api-version": process.env.NEXT_PUBLIC_X_API_VERSION,
            "x-api-key": process.env.NEXT_PUBLIC_X_API_KEY,
            Authorization: `Bearer ${authorization}`,
        },
    })


    const onHandleProfileStatus: SubmitHandler<ProfielStatusFormField> = (data) => {
        mutation.mutate({
            status: data.status
        }, {
            onSuccess: () => {
                message.success("Proifle Status Changed")
            },
            onError: () => {
                message.error("There is something while updating")
            }
        })
    }


    useEffect(() => {
        const handleResize = () => setWindowWidth(window.innerWidth);
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, [windowWidth]);


    useEffect(() => {
        const dbStatus = data?.data?.Profile?.status;
        if (!dbStatus) return;

        setValue("status", dbStatus as StatusKey, {
            shouldDirty: false,
        });
    }, [data, setValue]);

    useEffect(() => {
        const handleUpdate = () => refetch()

        socket.on("profile:updateProfile", handleUpdate)
        socket.on("profile:updatedStatus", handleUpdate)
        socket.on("profile:updatedAvatar", handleUpdate)

        return () => {
            socket.off  ("profile:updateProfile", handleUpdate)
            socket.off("profile:updatedStatus", handleUpdate)
            socket.off("profile:updatedAvatar", handleUpdate)
        }
    }, [socket, refetch])

    const onMenuClick: MenuProps["onClick"] = ({ key }) => {
        const selectedStatus = key as StatusKey;

        setValue("status", selectedStatus);
        HandleSubmitStatus(onHandleProfileStatus)();
    };


    return (
        <Space
            size={50}
            orientation="vertical"
            style={{ width: "100%", padding: "2rem" }}
        >
            <Space size="middle" orientation="vertical" style={{ width: "100%" }}>
                <h2 className={PrimaryFont.className}>Personal Information</h2>

                <Card>
                    <Flex
                        orientation={windowWidth <= 765 ? "vertical" : "horizontal"}
                        align="flex-start"
                        justify="space-between"
                        style={{ width: "100%", marginBottom: 40 }}
                    >
                        <Space size="large" align="center" style={{ flex: 1 }}>


                            <AvatarPage />

                            <div>
                                <Space size="large" align="center">
                                    <h2
                                        className={PrimaryFont.className}
                                        style={{ margin: 0, fontSize: 20, fontWeight: 600 }}
                                    >
                                        {data?.data.Profile.first_name}{" "}
                                        {data?.data.Profile.last_name}
                                    </h2>

                                    <Dropdown menu={{ items, onClick: onMenuClick }} trigger={["click"]} arrow>
                                        <Button htmlType="button" style={{ height: 33 }}>
                                            <Space>
                                                {data?.data.Profile.status
                                                    ? (() => {
                                                        const normalizedStatus = data.data.Profile.status.replaceAll(" ", "_") as StatusKey;
                                                        return (
                                                            <>
                                                                {STATUS_MAP[normalizedStatus]?.icon}
                                                                {STATUS_MAP[normalizedStatus]?.label}
                                                            </>
                                                        );
                                                    })()
                                                    : currentStatus}
                                            </Space>
                                        </Button>
                                    </Dropdown>
                                </Space>

                                <div style={{ color: "#6b7280", fontSize: 14, marginTop: 4 }}>
                                    {data?.data.email}
                                </div>
                            </div>
                        </Space>

                    </Flex>

                    <Space size={10} orientation="vertical" style={{ width: "100%" }}>
                        <InputPropsHTML
                            register={register}
                            label="Full name"
                            disabled
                            name="email"
                            error={errors.email}
                            placeholder={`${data?.data.Profile.first_name}`}
                        />
                        <InputPropsHTML
                            register={register}
                            label="Full name"
                            disabled
                            name="email"
                            error={errors.email}
                            placeholder={`${data?.data.Profile.last_name}`}
                        />
                    </Space>
                </Card>
            </Space>

            <Security />
        </Space>
    );
}
