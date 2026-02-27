"use client";

import { CaretDownOutlined, ExclamationCircleOutlined, LogoutOutlined } from "@ant-design/icons";
import { Avatar, Button, Dropdown, MenuProps, message, Modal, Space } from "antd";
import { Header } from "antd/es/layout/layout";
import { useEffect, useState } from "react";
import { deleteCookie } from 'cookies-next'
import { useRouter } from "next/navigation";
import Image from 'next/image';


//components


//lib and hooks
import useFormMutation from "@/lib/hooks/useMutation";
import getLocalStorage from "@/lib/util/localStorage";
import { PrimaryFont } from "@/lib/typography";
import SpinLoading from "@/lib/loading/loading";


interface Profile {
    first_name: string;
    last_name: string;
    image_url: string
}

interface LocalData {
    user_id: string,
    Profile?: Profile;
}

export default function Headers() {
    const router = useRouter()
    const [mounted, setMounted] = useState(false);
    const [localData, setLocalData] = useState<LocalData | null>(null);

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setMounted(true);
        setLocalData(getLocalStorage());
    }, []);

    const mutation = useFormMutation({
        key: ["Logout", localData?.user_id],
        method: "POST",
        url: `auth/logout/${localData?.user_id}`,
    })



    const handleLogout = () => {
        mutation.mutate(undefined, {
            onSuccess: () => {
                message.success("Successfully Logout")
            }
        })
        window.localStorage.removeItem("data")
        deleteCookie("access_token");
        setTimeout(() => {
            router.replace("/auth/login");
        }, 1000)
    };


    const showLogoutModal = () => {
        Modal.confirm({
            title: "Confirm Logout",
            icon: <ExclamationCircleOutlined />,
            content: "Are you sure you want to logout?",
            okText: "Logout",
            okType: "danger",
            cancelText: "Cancel",
            centered: true,
            onOk: handleLogout,
        });
    };


    const items: MenuProps["items"] = [
        {
            key: "logout",
            icon: <LogoutOutlined />,
            label: "Logout",
            onClick: showLogoutModal,
            className: PrimaryFont.className,
        },
    ];

    if (!mounted) return <SpinLoading />;

    return (
        <Header
            style={{
                height: 90,
                width: "100%",
                background: "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-end",
                borderBottom: "1px solid #e6e6e6ff",
                padding: "0 20px",
            }}
        >
            <Space align="center" size={16}>
                <Dropdown
                    menu={{ items }}
                    trigger={["click"]}
                    placement="bottomRight"
                >
                    <Space
                        align="center"
                        size={16}
                        style={{ cursor: "pointer" }}
                    >
                        <Space align="center" size={10}>
                            <Avatar
                                shape="square"
                                size={45}
                                src={`${localData?.Profile?.image_url}` || "/default.jpg"}
                                alt={`${localData?.Profile?.first_name ?? ""} ${localData?.Profile?.last_name ?? ""}`}
                            />

                            {localData?.Profile && (
                                <span
                                    className={PrimaryFont.className}
                                    style={{ fontWeight: 400, fontSize: 16 }}
                                >
                                    {`${localData.Profile.first_name ?? ""} ${localData.Profile.last_name ?? ""}`}
                                </span>
                            )}
                        </Space>

                        <Button
                            type="text"
                            shape="circle"
                            icon={<CaretDownOutlined />}
                            style={{ color: "#000" }}
                        />
                    </Space>
                </Dropdown>
            </Space>
        </Header>
    );
}
