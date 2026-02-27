import React, { ReactNode } from 'react';
import { FieldError, FieldValues, Path, UseFormRegister } from 'react-hook-form';
import { PrimaryFont } from '@/lib/typography';

interface Props<T extends FieldValues> {
    label: string;
    placeholder?: string;
    isRequired?: boolean;
    name: Path<T>;
    register: UseFormRegister<T>;
    error?: FieldError;
    type?: string;
    disabled?: boolean;
    prefix?: ReactNode;
}

export default function InputPropsHTML<T extends FieldValues>({
    label,
    name,
    register,
    isRequired,
    placeholder,
    error,
    type,
    prefix,
    disabled
}: Props<T>) {


    return (
        <div style={{ display: "flex", flexDirection: "column", gap: "5px", width: "100%" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                <label className={PrimaryFont.className}>{label}</label>
                {isRequired && <span style={{ color: "red" }}>*</span>}
            </div>

            <div style={{ position: "relative", width: "100%" }}>
                {prefix && (
                    <span style={{
                        position: "absolute",
                        top: "50%",
                        left: 10,
                        transform: "translateY(-50%)",
                        pointerEvents: "none",
                    }}>
                        {prefix}
                    </span>
                )}
                <input
                    type={type}
                    placeholder={placeholder}
                    disabled={disabled}
                    {...register(name)}
                    style={{
                        width: "100%",
                        height: 45,
                        padding: prefix ? "0 12px 0 36px" : "0 12px",
                        border: error ? "1px solid red" : "1px solid #ccc",
                        borderRadius: 5,
                        fontSize: 14,
                        background: "#fff",
                        color: "#000",
                        outline: "none"
                    }}
                />
            </div>

            {error && (
                <span style={{ color: "red", fontSize: 14 }}>
                    {error.message}
                </span>
            )}
        </div>
    );
}
