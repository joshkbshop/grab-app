"use client";

import useFormQuery from "@/lib/hooks/useQuery";
import { useParams } from "next/navigation";
import { Button, Flex, message, Table, TableProps } from "antd";
import CheckboxProps from "@/components/checkbox";
import React, { useEffect, useState } from "react";
import { PermissionData } from "@/lib/interface/result";
import useFormHook from "@/lib/hooks/useFormHook";
import { PermissionSchema } from "@/lib/validation/permission.validation";
import useFormMutation from "@/lib/hooks/useMutation";
import { PermissionFormField } from "@/lib/types";
import { getAccessToken } from "@/lib/util/accessToken";
import SpinLoading from "@/lib/loading/loading";

type Options = {
    name: string;
    permission: { key: string; checked: boolean }[];
};

interface DataType {
    name: string;
    permission: { key: string; checked: boolean }[];
    sub_modules?: Options[];
    children?: Options[];
}

export default function RoleID() {
    const { slug } = useParams();

    const [TableData, setTableData] = useState<DataType[]>([]);
    const [authorization] = useState<string | null>(getAccessToken)

    const { data, isLoading } = useFormQuery<PermissionData>({
        headers: {
            "x-api-version": process.env.NEXT_PUBLIC_X_API_VERSION,
            "x-api-key": process.env.NEXT_PUBLIC_X_API_KEY,
            Authorization: `Bearer ${authorization}`,
        },
        key: ["Role", slug],
        url: `maintenance/permissions/getPermissionByRoleId?slug=${slug}`,
    });

    const API_PERMISSIONS = data?.data?.Permission.map((p: { name: string }) => p.name) ?? [];

    const handlePermissionToggle = (record: DataType | Options, permissionKey: string) => {
        setTableData(prev =>
            prev.map(item => {
                if (item.name === record.name) {
                    return {
                        ...item,
                        permission: item.permission.map(p =>
                            p.key === permissionKey ? { ...p, checked: !p.checked } : p
                        ),
                    };
                }

                if (item.children) {
                    return {
                        ...item,
                        children: item.children.map(child =>
                            child.name === record.name
                                ? {
                                    ...child,
                                    permission: child.permission.map(p =>
                                        p.key === permissionKey ? { ...p, checked: !p.checked } : p
                                    ),
                                }
                                : child
                        ),
                    };
                }

                return item;
            })
        );
    };

    const ModuleStructure: DataType[] = [
        { name: "Overview", permission: ["read.overview"].map(k => ({ key: k, checked: false })) },
        {
            name: "Booking",
            permission: ["read.booking", "create.booking", "update.booking", "delete.booking", "export.booking"].map(
                k => ({ key: k, checked: false })
            ),
        },
        {
            name: "Applications",
            permission: ["read.applications", "create.applications", "update.applications", "delete.applications", "approved.applications", "export.applications"].map(
                k => ({ key: k, checked: false })
            ),
        },
        {
            name: "Products",
            permission: ["read.products", "create.products", "update.products", "delete.products"].map(
                k => ({ key: k, checked: false })
            ),
        },
        {
            name: "Reports",
            permission: ["read.reports", "create.reports", "update.reports", "delete.reports"].map(
                k => ({ key: k, checked: false })
            ),
            sub_modules: [
                {
                    name: "Analytics Report",
                    permission: ["read.analytics_report", "export.analytics_report"].map(
                        k => ({ key: k, checked: false })
                    ),
                },
                {
                    name: "Sales Report",
                    permission: ["read.sales_report", "export.sales_report"].map(
                        k => ({ key: k, checked: false })
                    ),
                },
                {
                    name: "Survey Report",
                    permission: ["read.survey_report", "export.survey_report"].map(
                        k => ({ key: k, checked: false })
                    ),
                },
            ],
        },
        {
            name: "Maintenance",
            permission: ["read.maintenance", "create.maintenance", "update.maintenance", "delete.maintenance"].map(
                k => ({ key: k, checked: false })
            ),
            sub_modules: [
                {
                    name: "User Management",
                    permission: ["read.user_management", "create.user_management", "update.user_management", "delete.user_management"].map(
                        k => ({ key: k, checked: false })
                    ),
                },
                {
                    name: "Branches",
                    permission: ["read.branches", "create.branches", "update.branches", "delete.branches"].map(
                        k => ({ key: k, checked: false })
                    ),
                },
                {
                    name: "Roles & Permission",
                    permission: ["read.roles_permission", "create.roles_permission", "update.roles_permission", "delete.roles_permission"].map(
                        k => ({ key: k, checked: false })
                    ),
                },
                {
                    name: "Services",
                    permission: ["read.service", "create.service", "update.service", "delete.service"].map(
                        k => ({ key: k, checked: false })
                    ),
                },
            ],
        },
    ];

    useEffect(() => {
        if (!isLoading) {
            const mapped = ModuleStructure.map(module => {
                const permission = module.permission.map(p => ({ ...p, checked: API_PERMISSIONS.includes(p.key) }));
                const children = module.sub_modules?.map(sub => ({
                    ...sub,
                    permission: sub.permission.map(p => ({ ...p, checked: API_PERMISSIONS.includes(p.key) })),
                }));
                return { ...module, permission, children };
            });

            // eslint-disable-next-line react-hooks/set-state-in-effect
            setTableData(mapped);
        }
    }, [API_PERMISSIONS, isLoading]);

    const columns: TableProps<DataType>["columns"] = [
        { title: "Module Name", dataIndex: "name", key: "name" },
        ...["read", "create", "update", "delete", "approved", "export"].map(type => ({
            title: type.toUpperCase(),
            key: type,
            render: (_: unknown, record: DataType | Options) => {
                const permission = record.permission.find(p => p.key.startsWith(`${type}.`));
                return permission ? (
                    <CheckboxProps
                        checked={permission.checked}
                        onChange={() => handlePermissionToggle(record, permission.key)}
                        label={""}
                    />
                ) : null;
            },
        })),
    ];

    const { setValue, getValues } = useFormHook({
        schema: PermissionSchema,
        defaultValues: {
            role_id: slug as string,
            permission: [],
        },
    });

    const mutation = useFormMutation<PermissionFormField>({
        method: "PATCH",
        key: ["UpdateRolePermissions", data?.data.role_id],
        url: `maintenance/permissions/adrolepermission/${data?.data.role_id}`,
        headers: {
            "x-api-version": process.env.NEXT_PUBLIC_X_API_VERSION,
            "x-api-key": process.env.NEXT_PUBLIC_X_API_KEY,
            Authorization: `Bearer ${authorization}`,
        },
    });

    const onHandleSave = () => {
        const selectedPermissions: string[] = TableData.flatMap(module => [
            ...module.permission.filter(p => p.checked).map(p => p.key),
            ...(module.children?.flatMap(child => child.permission.filter(p => p.checked).map(p => p.key)) ?? []),
        ]);

        setValue("permission", selectedPermissions);

        mutation.mutate(
            {
                role_id: data?.data.role_id as string,
                permission: selectedPermissions,
            },
            {
                onSuccess: () => {
                    message.success("Permissions updated successfully")
                    window.location.reload()
                },
                onError: () => message.error("Failed to update permissions"),
            }
        );
    };

    return (
        <div style={{ padding: 20 }}>
            {isLoading ? (
                <SpinLoading />
            ) : (
                <>
                    <Table
                        columns={columns}
                        bordered={false}
                        dataSource={TableData}
                        rowKey={record => record.name}
                        pagination={false}
                    />
                    <Flex align="center" justify="flex-end" style={{ marginTop: 20 }}>
                        <Button onClick={onHandleSave} size="middle" type="primary" style={{ padding: "18px 20px" }}>
                            Save
                        </Button>
                    </Flex>
                </>
            )}
        </div>
    );
}
