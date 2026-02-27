'use client';

import React, { useState } from "react";
import { Controller, FieldValues, Path, Control } from "react-hook-form";
import { Upload, message } from "antd";
import { UploadOutlined } from "@ant-design/icons";
import type { UploadFile, RcFile } from "antd/es/upload/interface";
import { PrimaryFont } from "@/lib/typography";

interface FileDraggerRHFProps<T extends FieldValues> {
    label: string;
    name: Path<T>;
    control: Control<T>;
    isRequired?: boolean;
    multiple?: boolean;
    accept?: string;
    maxSizeMB?: number;
}

export default function FileDraggerRHF<T extends FieldValues>({
    label,
    name,
    control,
    isRequired,
    multiple = false,
    accept,
    maxSizeMB = 10,
}: FileDraggerRHFProps<T>) {
    const [fileList, setFileList] = useState<UploadFile<RcFile>[]>([]);

    return (
        <div>
            <label
                className={PrimaryFont.className}
                style={{ display: "block", marginBottom: 8, fontWeight: 500 }}
            >
                {label} {isRequired && <span style={{ color: "red" }}>*</span>}
            </label>

            <Controller
                name={name}
                control={control} rules={{ required: "Resume is required" }}
                render={({ field, fieldState }) => (
                    <>
                        <Upload.Dragger
                            multiple={multiple}
                            accept={accept}
                            fileList={fileList}
                            beforeUpload={(file) => {
                                if (file.size > maxSizeMB * 1024 * 1024) {
                                    message.error(`File exceeds ${maxSizeMB}MB`);
                                    return Upload.LIST_IGNORE;
                                }
                                return false; // prevent auto upload
                            }}
                            onChange={({ fileList: newFileList }) => {
                                setFileList(newFileList);

                                if (multiple) {
                                    field.onChange(
                                        newFileList
                                            .map((f) => f.originFileObj)
                                            .filter(Boolean)
                                    );
                                } else {
                                    field.onChange(newFileList[0]?.originFileObj);
                                }
                            }}
                            onRemove={(file) => {
                                const updated = fileList.filter((f) => f.uid !== file.uid);
                                setFileList(updated);

                                if (multiple) {
                                    field.onChange(
                                        updated.map((f) => f.originFileObj).filter(Boolean)
                                    );
                                } else {
                                    field.onChange(undefined);
                                }
                            }}
                            style={{ borderRadius: 6, background: "#fafafa" }}
                        >
                            <p style={{ marginBottom: 16 }}>
                                <UploadOutlined style={{ fontSize: 48 }} />
                            </p>

                            <p style={{ fontSize: 16, fontWeight: 500 }}>
                                {multiple
                                    ? `Upload files (max ${maxSizeMB}MB each)`
                                    : `Upload a file (max ${maxSizeMB}MB)`}
                            </p>
                        </Upload.Dragger>

                        {fieldState.error && (
                            <span style={{ color: "red", fontSize: 14 }}>
                                {fieldState.error.message}
                            </span>
                        )}
                    </>
                )}
            />
        </div>
    );
}
