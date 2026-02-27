// components/modal.tsx
import { Modal } from "antd";
import React, { ReactNode, useRef } from "react";
import { FieldValues, SubmitHandler, UseFormHandleSubmit } from "react-hook-form";

interface Props<T extends FieldValues> {
    width?: number;
    height?: number;
    title: string | undefined;
    value: boolean | undefined;
    onClose?: () => void;
    children: ReactNode;
    onHandleSubmit?: SubmitHandler<T> | undefined;
    handleSubmit?: UseFormHandleSubmit<T> | undefined;
}

export default function ModalForm<T extends FieldValues>({
    width,
    height,
    title,
    value,
    onClose,
    children,
    onHandleSubmit,
    handleSubmit
}: Props<T>) {

    const formRef = useRef<HTMLFormElement>(null);

    return (
        <Modal
            width={width}
            centered={true}
            open={value}
            title={title}
            onOk={() => formRef.current?.requestSubmit()}
            onCancel={onClose}

            styles={{
                title: {
                    fontSize: 18
                },
                body: {
                    height: height,
                    overflow: "auto",
                    scrollbarWidth: "none",
                },
                footer: {
                    height: 45,
                    display: "flex",
                    justifyContent: "flex-end",
                    alignItems: "center"
                }
            }}
            getContainer={document.body}
        >
            <form
                ref={formRef}
                onSubmit={handleSubmit && onHandleSubmit ? handleSubmit(onHandleSubmit) : undefined}
            >
                {children}
            </form>
        </Modal>
    );
}
