"use client"

import { ArrowRightOutlined, DeleteOutlined, EditOutlined } from '@ant-design/icons'
import { Card, Divider, Button, Space, Modal, message } from 'antd'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

//components
import ModalForm from '@/components/modal'
import InputPropsHTML from '@/components/input'
import Textarea from '@/components/textarea'


//lib & hook
import useFormHook from '@/lib/hooks/useFormHook'
import useFormMutation from '@/lib/hooks/useMutation'
import { PrimaryFont } from '@/lib/typography'
import { RoleDeleteSchema, RoleSchema } from '@/lib/validation/role.validation'
import { SubmitHandler } from 'react-hook-form'
import { RoleDeleteFormField, RoleEditFormField } from '@/lib/types'
import { getAccessToken } from '@/lib/util/accessToken'


interface Props {
    role_id: string
    name: string
    description: string
    slug: string
}

export default function RoleCard({ role_id, name, description, slug }: Props) {

    const router = useRouter();

    const [authorization] = useState<string | null>(getAccessToken)
    const [isModalEdit, setModalEdit] = useState<boolean>(false);

    const toggleModalEdit = () => setModalEdit(prev => !prev)



    const DeleteMutation = useFormMutation<RoleDeleteFormField>({
        key: ["DeleteMutation", role_id],
        method: "PATCH",
        url: `maintenance/roles/update/${role_id}`,
        headers: {
            "x-api-version": process.env.NEXT_PUBLIC_X_API_VERSION,
            "x-api-key": process.env.NEXT_PUBLIC_X_API_KEY,
            "Authorization": `Bearer ${authorization}`
        }
    })


    const { handleSubmit: DeleteHandleSubmit } = useFormHook({
        schema: RoleDeleteSchema,
        defaultValues: {
            role_id: role_id
        }
    })


    const onHandleSubmitDelete: SubmitHandler<RoleDeleteFormField> = (data) => {
        try {
            DeleteMutation.mutate({
                role_id: role_id
            }, {
                onSuccess: () => {
                    message.success("Successfully deleted")
                },
                onError: () => {
                    message.error("Failed to delete. Please try again")
                }
            })
        }
        catch (error) {
            console.error("There is something wrong while updating", error)
        }
    }


    const EditMutation = useFormMutation<RoleEditFormField>({
        key: ["EditMutation", role_id],
        method: "PUT",
        url: `maintenance/roles/updateRole/${role_id}`,
        headers: {
            "x-api-version": process.env.NEXT_PUBLIC_X_API_VERSION,
            "x-api-key": process.env.NEXT_PUBLIC_X_API_KEY,
            "Authorization": `Bearer ${authorization}`
        }
    })


    const { register, errors, handleSubmit: EditHandleSubmit } = useFormHook({
        schema: RoleSchema,
        defaultValues: {
            description,
            name
        }
    })


    const onHandleSubmitEdit: SubmitHandler<RoleEditFormField> = (data) => {
        try {
            EditMutation.mutate({
                description: data.description,
                name: data.name
            }, {
                onSuccess: () => {
                    message.success("Role was successfully updated")
                },
                onError: () => {
                    message.error("Failed to update. Please try again")
                }
            })
        }
        catch (error) {
            console.error("There is something wrong while updating", error)
        }
    }




    const toggleDelete = () => {
        Modal.confirm({
            title: "Do you want to delete this item?",
            content: `Do you want to delete ${name.toUpperCase()} Once you delete this, it cannot be reverted.`,
            centered: true,

            onOk: () => {
                DeleteHandleSubmit(onHandleSubmitDelete)()
            }
        })
    }




    return (
        <div>
            <ModalForm
                title='Do you want to edit it?'
                value={isModalEdit}
                onClose={toggleModalEdit}
                onHandleSubmit={onHandleSubmitEdit}
                handleSubmit={EditHandleSubmit}
                width={750}
            >

                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    <InputPropsHTML
                        register={register}
                        error={errors.name}
                        isRequired={true}
                        label="Role Name"
                        name="name"
                    />
                    <Textarea
                        isRequired={true}
                        label='Description'
                        name='description'
                        placeholder=''
                        register={register}
                        rows={6}
                        error={errors.description}
                    />
                </div>
            </ModalForm>
            <Card
                style={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    height: "auto",
                    padding: 0,
                }}
            >

                <div>
                    <h2 className={PrimaryFont.className} style={{ fontSize: 18, fontWeight: "normal", marginBottom: 4 }}>
                        {name}
                    </h2>
                    <span style={{ fontSize: 15, color: "#555" }}>{description}</span>
                </div>

                <Divider />


                <Space style={{ width: "100%", display: "flex", justifyContent: "space-between" }}>
                    <Space align='center' style={{ width: "100%" }}>
                        <Button
                            style={{
                                width: 40,
                                height: 40,
                                padding: 0
                            }
                            }
                            danger
                            block
                            icon={< DeleteOutlined />}
                            size="middle"
                            onClick={toggleDelete}

                        />
                        <Button
                            style={{
                                width: 40,
                                height: 40,
                                padding: 0
                            }}
                            type="default"
                            onClick={toggleModalEdit}
                            block
                            icon={<EditOutlined />}
                            size="middle"
                        />
                    </Space>
                    <Button
                        type="primary"
                        style={{
                            background: "#5B3721",
                            border: "none",
                            borderRadius: 100,
                            width: 40,
                            height: 40,
                            padding: 0,
                        }}
                        onClick={() => router.push(`/dashboard/maintenance/roles/${slug}`)}
                        icon={<ArrowRightOutlined style={{ color: "#fff" }} />}
                    />
                </Space >
            </Card >
        </div >
    )
}
