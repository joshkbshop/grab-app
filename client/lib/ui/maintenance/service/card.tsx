"use client";

import React, { useState } from "react";
import { DeleteOutlined, EditOutlined, MinusCircleOutlined, PlusOutlined } from "@ant-design/icons";
import { Card, Divider, Flex, Button, message, Space } from "antd";
import { SubmitHandler, useFieldArray } from "react-hook-form";
import Image from 'next/image'

//component
import Input from '@/components/input'
import Textarea from "@/components/textarea";
import ModalForm from "@/components/modal";

//lib & hook
import useFormHook from "@/lib/hooks/useFormHook";
import useFormMutation from "@/lib/hooks/useMutation";
import { UpdateServieFormField } from "@/lib/types/index";
import { hasPermission2 } from "@/lib/util/permission";
import { getAccessToken } from "@/lib/util/accessToken";
import { DeleteServiceSchema, UpdateServiceSchema } from "@/lib/validation/service.validation";


type DurationPrice = {
    duration: number,
    price: number
}
interface Props {
    service_id: string
    name: string;
    description: string
    duration_price: Array<DurationPrice>
}

export default function ServiceCard({ service_id, name, description, duration_price }: Props) {


    const [authorization] = useState<string | null>(getAccessToken)
    const [isModalDelete, setIsModalDelete] = useState(false);
    const [isModalEdit, setIsModalEdit] = useState(false);

    const toggleModalDelete = () => setIsModalDelete(prev => !prev);
    const toggleModalEdit = () => setIsModalEdit(prev => !prev);

    const { register, errors, handleSubmit: EditHandleSubmit, control, } = useFormHook({
        schema: UpdateServiceSchema,
        defaultValues: {
            name,
            description,
            duration_price,
            service_id
        }
    })


    const { handleSubmit: DeleteHandleSubmit } = useFormHook({
        schema: DeleteServiceSchema,
        defaultValues: {
            service_id
        }
    })


    const EditMutaiton = useFormMutation<UpdateServieFormField>({
        key: ["EditMutation", service_id],
        method: "PUT",
        url: `maintenance/category/services/updateService/${service_id}`,
        headers: {
            "x-api-version": process.env.NEXT_PUBLIC_X_API_VERSION,
            "x-api-key": process.env.NEXT_PUBLIC_X_API_KEY,
            "Authorization": `Bearer ${authorization}`
        }
    })

    const DeleteMutation = useFormMutation({
        key: ["DeleteMutation", service_id],
        method: "PATCH",
        url: `maintenance/category/services/update/${service_id}`,
        headers: {
            "x-api-version": process.env.NEXT_PUBLIC_X_API_VERSION,
            "x-api-key": process.env.NEXT_PUBLIC_X_API_KEY,
            "Authorization": `Bearer ${authorization}`
        }
    })

    const onHandleSubmitEdit: SubmitHandler<UpdateServieFormField> = (data) => {

        try {
            EditMutaiton.mutate({
                name: data.name,
                service_id: service_id,
                description: data.description,
                duration_price: data.duration_price
            }, {
                onSuccess: () => {
                    message.success("Update Successfully")
                },
                onError: () => {

                    message.error("There is something wrong while updating")
                }
            })
        }
        catch (error) {
            console.log(error)
        }
    };

    const onHandleSubmitDelete = () => {
        DeleteMutation.mutate(undefined, {
            onSuccess: () => {
                message.success("Succesfully Deleted")
            },
            onError: (err) => {
                console.log(err)
                message.error("There is an error while creating")
            }
        })
    };

    const { fields, append, remove } = useFieldArray({
        name: "duration_price",
        control
    })

    return (
        <>
            <Card style={{ height: "auto", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <div
                    style={{
                        height: 200,
                        background: "#ddd",
                        borderRadius: 5,
                        marginBottom: 8,
                        position: "relative"
                    }}
                >

                    <Image src={"/default.jpg"} alt="" layout='fill' style={{ borderRadius: 5, objectFit: "cover" }} />

                </div>

                <Divider />

                <Flex justify="space-between" align="center" gap={8}>
                    <b>{name}</b>

                    <Flex gap={4}>
                        {hasPermission2("delete.service") &&
                            <>
                                <Button
                                    onClick={toggleModalDelete}
                                    danger
                                    size="middle"
                                    icon={<DeleteOutlined />}
                                />
                            </>
                        }
                        {hasPermission2("update.service") &&
                            <>

                                <Button
                                    onClick={toggleModalEdit}
                                    size="middle"
                                    icon={<EditOutlined />}
                                />
                            </>
                        }
                    </Flex>
                </Flex>
            </Card>

            <ModalForm
                title="Do you want to delete this item?"
                value={isModalDelete}
                onClose={toggleModalDelete}
                onHandleSubmit={onHandleSubmitDelete}
                handleSubmit={DeleteHandleSubmit}
            >
                Do you want to delete <b>{name}</b>? Once you delete this, it cannot be reverted.
            </ModalForm>

            <ModalForm
                title="Do you want to edit it?"
                value={isModalEdit}
                onClose={toggleModalEdit}
                onHandleSubmit={onHandleSubmitEdit}
                handleSubmit={EditHandleSubmit}
                width={750}
            >
                <Input
                    register={register}
                    error={errors.name}
                    isRequired={true}
                    label="Service Name"
                    name="name"
                />

                <Textarea
                    label="Description"
                    name="description"
                    register={register}
                    isRequired={false}
                    placeholder={description}
                    rows={6}
                    error={errors.description}
                />

                {fields.map((field, index) => (
                    <Space
                        key={field.id}
                        size="middle"
                        align="center"
                        style={{
                            display: "flex",
                            padding: 16,
                            border: "1px solid #f0f0f0",
                            borderRadius: 10,
                            marginBottom: 12,
                            background: "#fafafa",
                            width: "100%",
                        }}
                    >
                        <Input
                            label="Duration"
                            name={`duration_price.${index}.duration`}
                            register={register}
                            error={errors?.duration_price?.[index]?.duration}
                            isRequired={true}
                        />

                        <Input
                            label="Price"
                            type="number"
                            name={`duration_price.${index}.price`}
                            register={register}
                            error={errors?.duration_price?.[index]?.price}
                            isRequired={true}
                        />

                        <Button
                            danger
                            shape="circle"
                            icon={<MinusCircleOutlined />}
                            onClick={() => remove(index)}
                            disabled={fields.length === 1}
                        />
                    </Space>
                ))}

                <Button
                    type="dashed"
                    icon={<PlusOutlined />}
                    onClick={() =>
                        append({
                            duration: 0,
                            price: 0,
                        })
                    }
                    block
                >
                    Add Duration & Price
                </Button>
            </ModalForm>
        </>
    );
}
