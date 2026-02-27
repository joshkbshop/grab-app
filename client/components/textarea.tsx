import React from 'react';
import { FieldError, FieldValues, Path, UseFormRegister } from 'react-hook-form';
import { PrimaryFont } from '@/lib/typography';

interface Props<T extends FieldValues> {
    placeholder?: string;
    isRequired?: boolean;
    rows?: number;
    label: string;
    name: Path<T>;
    error?: FieldError;
    register: UseFormRegister<T>;
}

export default function TextareaHTML<T extends FieldValues>({
    placeholder = '',
    rows = 4,
    label,
    name,
    error,
    isRequired = false,
    register,
}: Props<T>) {
    const { ref, ...rest } = register(name);

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4, width: '100%' }}>
            <label className={PrimaryFont.className} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                {label} {isRequired && <span style={{ color: 'red' }}>*</span>}
            </label>

            <textarea
                {...rest}
                ref={ref}
                name={name}
                rows={rows}
                placeholder={placeholder}
                style={{
                    width: '100%',
                    padding: '8px 12px',
                    borderRadius: 4,
                    border: error ? '1px solid red' : '1px solid #d9d9d9',
                    fontSize: 14,
                    fontFamily: 'inherit',
                    outline: 'none',
                    resize: 'vertical',
                    transition: 'border 0.2s, box-shadow 0.2s',
                    background: "#fff",
                    color: "#000"
                }}
                onFocus={(e) => {
                    e.currentTarget.style.border = '1px solid #40a9ff';
                    e.currentTarget.style.boxShadow = '0 0 0 2px rgba(24, 144, 255, 0.2)';
                }}
                onBlur={(e) => {
                    e.currentTarget.style.border = error ? '1px solid red' : '1px solid #d9d9d9';
                    e.currentTarget.style.boxShadow = 'none';
                }}
            />

            {error && <span style={{ color: 'red', fontSize: 12 }}>{error.message}</span>}
        </div>
    );
}
