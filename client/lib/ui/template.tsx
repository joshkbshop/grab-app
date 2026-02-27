/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { ReactNode } from "react";
import { Input, Space, Select, Button, Typography, DatePicker, Col, Row } from "antd";
import { FileExcelOutlined } from "@ant-design/icons";
import { FieldValues, SubmitHandler, UseFormHandleSubmit } from "react-hook-form";
import { SearchProps } from "antd/es/input";
import { usePathname } from 'next/navigation'
import { CSVLink } from 'react-csv'


const { RangePicker } = DatePicker
const { Text } = Typography;
const { Search } = Input;


//component
import ModalForm from "@/components/modal";

//lib & hook
import { hasAnyPermission } from "@/lib/util/hasAnyPermisison";

type OptionsProps = {
    label: string
    key: string
    value: string
}

interface SelectArray {
    key: string
    label: string
    options?: OptionsProps[] | []
    type: "timeRange" | "select"
}
interface CSVProps {
    data: Record<string, any>[],
    headers: Array<{
        label: string
        key: string
    }>
    filename?: string
}

interface Props<T extends FieldValues> {
    children?: ReactNode;
    onHandleAddNew?: () => void
    isModalOpen?: boolean
    onHandleSubmit?: SubmitHandler<T>;
    handleSubmit?: UseFormHandleSubmit<T>;
    modalChildren?: ReactNode,
    modalTitle?: string | undefined
    modalHeight?: number;
    selectFilter: SelectArray[]
    onSelectChange: <T extends string | number>(key: string, value: T) => void
    onSearch?: SearchProps["onSearch"];

    csv?: CSVProps
}


export default function Template<T extends FieldValues>({
    children,
    onHandleAddNew,
    isModalOpen,
    handleSubmit, onHandleSubmit, modalChildren, modalTitle,
    selectFilter,
    onSelectChange,
    modalHeight,
    onSearch,
    csv
}: Props<T>) {


    const pathname = usePathname()

    return (
        <div style={{ padding: "20px 30px" }}>
            <Space size={45} orientation="vertical" style={{ width: "100%" }}>
                <Space orientation="vertical" style={{ width: "100%" }}>
                    <div
                        style={{
                            display: "flex",
                            width: "100%",
                            gap: 16,
                            flexWrap: "wrap",
                            justifyContent: "flex-end",
                            alignItems: "center",
                        }}
                    >
                        <div style={{ flex: "1 1 200px", maxWidth: 350, minWidth: 150 }}>
                            <Search
                                placeholder="Search..."
                                size="large"
                                onSearch={onSearch}
                                style={{ width: "100%" }}
                            />
                        </div>

                        {hasAnyPermission([
                            "create.booking",
                            "create.products",
                            "create.branches",
                            "create.service",
                            "create.roles_permission",
                            "create.user_management"
                        ],
                            pathname,
                            [
                                "/dashboard/products",
                                "/dashboard/booking",
                                "/dashboard/maintenance/user-management",
                                "/dashboard/maintenance/branches",
                                "/dashboard/maintenance/roles",
                                "/dashboard/maintenance/services/*",
                            ]
                        ) && (

                                <Button
                                    onClick={onHandleAddNew}
                                    style={{
                                        height: 40,
                                        background: "#5B3721",
                                        color: "#fff",
                                    }}
                                >
                                    Add New
                                </Button>
                            )}
                    </div>
                    <Row gutter={[7, 7]} justify="end" style={{ width: "100%" }}>


                        {selectFilter.map(({ key, label, options, type }, index) => {
                            if (type === "timeRange") {
                                return (
                                    <Col xs={24} sm={12} md={6} lg={4} xl={3} key={index}>
                                        <RangePicker
                                            allowClear
                                            style={{ width: "100%", height: 40 }}
                                            onChange={(dates, dateStrings) => {
                                                if (!dates) {
                                                    onSelectChange(`${key}_start_time`, "");
                                                    onSelectChange(`${key}_end_time`, "");
                                                    onSelectChange("sortBy", "desc");
                                                    onSelectChange("orderBy", "created_at");
                                                    onSelectChange("limit", 20);
                                                } else {
                                                    onSelectChange(`${key}_start_time`, dateStrings[0]);
                                                    onSelectChange(`${key}_end_time`, dateStrings[1]);
                                                }
                                            }}
                                        />
                                    </Col>
                                );
                            }

                            return (
                                <Col xs={24} sm={12} md={8} lg={6} xl={4} key={index}>
                                    <Select
                                        placeholder={`Select ${label}`}
                                        style={{ width: '100%', height: 40 }}
                                        onChange={(value) => onSelectChange(key, value)}
                                        allowClear
                                        options={options?.map(opt => ({
                                            label: opt.label,
                                            value: opt.value,
                                            key: opt.key ?? opt.value,
                                        }))}
                                    />
                                </Col>
                            );
                        })}
                    </Row>
                    {hasAnyPermission(
                        [
                            "export.applications",
                            "export.bookings",
                            "export.analytics_report",
                            "export.sales_report",
                            "export.survey_report"
                        ],
                        pathname,
                        [
                            "/dashboard/applications",
                            "/dashboard/booking",
                        ]
                    ) && (
                            <Space style={{ width: "100%", display: "flex", justifyContent: "flex-end" }}>

                                <CSVLink
                                    data={csv?.data ?? []}
                                    headers={csv?.headers ?? []}
                                    filename={csv?.filename ?? "export.csv"}
                                >
                                    <Button htmlType="button" style={{ width: "100%", height: 40, background: "#217346", color: "#fff" }}>
                                        <FileExcelOutlined />
                                        <Text style={{ color: "#fff" }}>Export CSV</Text>
                                    </Button>

                                </CSVLink>

                            </Space>
                        )}
                </Space>

                {children}


            </Space>

            <ModalForm

                title={modalTitle}
                onClose={onHandleAddNew}
                value={isModalOpen}
                onHandleSubmit={onHandleSubmit}
                handleSubmit={handleSubmit}
                width={750}
                height={modalHeight}
            >
                <>
                    {modalChildren}
                </>
            </ModalForm>
        </div >
    );
}
