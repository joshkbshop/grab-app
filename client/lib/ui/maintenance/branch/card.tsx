import React, { useState } from 'react'
import { DeleteOutlined, EditOutlined } from '@ant-design/icons'
import { Card, Flex, Divider, Button, message } from 'antd'
import { SubmitHandler } from 'react-hook-form'


//component
import InputProps from '@/components/input'
import ModalForm from '@/components/modal'

//lib & hook
import useFormHook from '@/lib/hooks/useFormHook'
import useFormMutation from '@/lib/hooks/useMutation'
import { BranchDeleteSchema, BranchSchema } from '@/lib/validation/branch.validation'
import { BranchDeleteFormField, BranchFormField } from '@/lib/types/index'
import { hasPermission2 } from '@/lib/util/permission'
import { getAccessToken } from '@/lib/util/accessToken'

interface Props {
    name: string
    offer: string
    cellphone: string
    telephone: string
    location: string
    branchID: string
}

export default function BranchCard({ branchID, cellphone, name, location, offer, telephone }: Props) {

    const [authorization] = useState<string | null>(getAccessToken)
    const [isModalDelete, setIsModalDelete] = useState(false);
    const [isModalEdit, setIsModalEdit] = useState(false);

    const toggleModalDelete = () => setIsModalDelete(prev => !prev);
    const toggleModalEdit = () => setIsModalEdit(prev => !prev);


    const { handleSubmit: DeleteHandleSubmit } = useFormHook({
        schema: BranchDeleteSchema,
        defaultValues: {
            branch_id: branchID
        }
    })


    const { register, errors, handleSubmit: EditHandleSubmit } = useFormHook({
        schema: BranchSchema,
        defaultValues: {
            cellphone,
            location,
            name,
            offer,
            telephone
        }
    })

    const EditMutation = useFormMutation({
        key: ["UpdateBranch"],
        method: "PUT",
        url: `maintenance/branches/updateBranch/${branchID}`,
        headers: {
            "x-api-version": process.env.NEXT_PUBLIC_X_API_VERSION,
            "x-api-key": process.env.NEXT_PUBLIC_X_API_KEY,
            "Authorization": `Bearer ${authorization}`
        }
    })


    const DeleteMutation = useFormMutation<BranchDeleteFormField>({
        key: ["DeleteMutation", branchID],
        method: "PATCH",
        url: `maintenance/branches/update/${branchID}`,
        headers: {
            "x-api-version": process.env.NEXT_PUBLIC_X_API_VERSION,
            "x-api-key": process.env.NEXT_PUBLIC_X_API_KEY,
            "Authorization": `Bearer ${authorization}`
        }
    })

    const onHandleSubmitDelete: SubmitHandler<BranchDeleteFormField> = (data) => {
        console.log("DELETE DATA", data);


        // eslint-disable-next-line @typescript-eslint/no-unused-expressions
        DeleteMutation.mutate({
            branch_id: branchID
        }, {
            onSuccess: () => {
                message.success("Succesfully Deleted")
                window.location.reload()
            },
            onError: (err) => {
                console.log(err)
                message.error("There is an error while creating")
            }
        })


    };


    const onHandleSubmitEdit: SubmitHandler<BranchFormField> = (data) => {
        try {
            EditMutation.mutate({
                cellphone: data.cellphone,
                location: data.location,
                name: data.name,
                offer: data.offer,
                telephone: data.telephone
            }, {
                onSuccess: () => {
                    message.success("Succesfully updated")
                    window.location.reload()
                },
                onError: (err) => {
                    console.log(err)
                    message.error("There is an error while creating")
                }
            })
        }
        catch (error) {
            console.error("There is something wrong while updating", error)
        }
    }
    return (
        <>
            <Card
                style={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    height: hasPermission2("delete.branches") && hasPermission2("update.branches") ? 220 : "auto",
                }}
            >
                <Flex vertical gap={4}>
                    <h2 style={{ fontSize: 14, margin: 0 }}>{name}</h2>
                    <span style={{ fontSize: 14 }}>{offer}</span>
                    <span style={{ fontSize: 14 }}>{cellphone}</span>
                    <span style={{ fontSize: 14 }}>{telephone}</span>
                </Flex>

                {hasPermission2("delete.branches") && hasPermission2("update.branches") &&
                    <Divider />}

                <Flex gap={8}>
                    {hasPermission2("delete.branches") &&
                        <>
                            <Button
                                danger
                                block
                                icon={<DeleteOutlined />}
                                size="middle"
                                onClick={toggleModalDelete}

                            />
                        </>}
                    {
                        hasPermission2("update.branches") && <>

                            <Button
                                type="default"
                                block
                                icon={<EditOutlined />}
                                size="middle"
                                onClick={toggleModalEdit}
                            />
                        </>
                    }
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
            >

                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    <InputProps
                        register={register}
                        error={errors.name}
                        isRequired={true}
                        label="Branch Name"
                        name="name"
                    />


                    <InputProps
                        register={register}
                        error={errors.location}
                        isRequired={true}
                        label="Location"
                        name="location"
                    />


                    <InputProps
                        register={register}
                        error={errors.cellphone}
                        isRequired={true}
                        label="Cellphone"
                        name="cellphone"
                    />


                    <InputProps
                        register={register}
                        error={errors.telephone}
                        isRequired={true}
                        label="Telephone"
                        name="telephone"
                    />

                </div>
            </ModalForm>
        </>
    )
}
