import { Controller, Control, FieldError, FieldValues, Path } from "react-hook-form";
import { Select } from "antd";
import { PrimaryFont } from "@/lib/typography";

interface SelectRHFProps<T extends FieldValues> {
    label: string;
    name: Path<T>;
    control: Control<T>;
    error?: FieldError;
    isRequired?: boolean;
    options: { label: string; value: string | boolean | unknown }[];
    placeholder?: string;
}

export default function SelectRHF<T extends FieldValues>({
    label,
    name,
    control,
    error,
    isRequired,
    options,
    placeholder = "Select an option",
}: SelectRHFProps<T>) {
    return (
        <div style={{ width: "100%", padding: 0, margin: 0 }}>
            <label
                className={PrimaryFont.className}
                style={{ display: "block", marginBottom: 8, fontWeight: 500 }}
            >
                {label} {isRequired && <span style={{ color: "red" }}>*</span>}
            </label>

            <Controller
                name={name}
                control={control}
                render={({ field }) => (
                    <Select
                        {...field}
                        value={field.value ?? undefined}
                        placeholder={placeholder}
                        options={options}
                        style={{ width: "100%", height: 40, borderColor: error ? 'red' : 'black' }}
                    />
                )}
            />

            {error && <span style={{ color: "red", fontSize: 14 }}>{error.message}</span>}
        </div>
    );
}