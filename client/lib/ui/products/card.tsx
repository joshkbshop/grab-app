import Image from 'next/image'
import { useState } from 'react'
import { DeleteOutlined, EditOutlined } from '@ant-design/icons'
import { Card, Divider, Flex, Button, Space, message } from 'antd'
import { SubmitHandler } from 'react-hook-form'


//components
import InputProps from '@/components/input'
import ModalForm from '@/components/modal'
import Textarea from '@/components/textarea'
import Fileupload from "@/components/upload";

//lib & hooks
import useFormHook from '@/lib/hooks/useFormHook'
import useFormMutation from '@/lib/hooks/useMutation'
import { DeleteProductFormField, UpdateProductFormField } from '@/lib/types'
import { getAccessToken } from '@/lib/util/accessToken'
import { hasPermission2 } from '@/lib/util/permission'
import { DeleteProductSchema, UpdateProductSchema } from '@/lib/validation/product.validation'

interface Props {
    product_id: string
    image: string
    name: string
    description: string
    stock: number
    price: number
}

export default function ProductCard({ product_id, image, name, stock, description, price }: Props) {


    const [authorization] = useState<string | null>(getAccessToken)
    const [isModalDelete, setIsModalDelete] = useState<boolean>(false)
    const [isModalEdit, setIsModalEdit] = useState<boolean>(false)

    const toggleModalDelete = () => setIsModalDelete(prev => !prev);
    const toggleModalEdit = () => setIsModalEdit(prev => !prev);


    const EditMutation = useFormMutation<FormData, UpdateProductFormField>({
        key: ["EditProduct", product_id],
        method: "PUT",
        url: `products/updateProduct/${product_id}`,
        headers: {
            "x-api-version": process.env.NEXT_PUBLIC_X_API_VERSION,
            "x-api-key": process.env.NEXT_PUBLIC_X_API_KEY,
            "Authorization": `Bearer ${authorization}`
        }
    })



    const DeleteMutation = useFormMutation({
        key: ["DeleteMutation", product_id],
        method: "PATCH",
        url: `products/update/${product_id}`,
        headers: {
            "x-api-version": process.env.NEXT_PUBLIC_X_API_VERSION,
            "x-api-key": process.env.NEXT_PUBLIC_X_API_KEY,
            "Authorization": `Bearer ${authorization}`
        }
    })

    const { register, errors, handleSubmit: EditHandleSubmit, control } = useFormHook({
        schema: UpdateProductSchema,
        defaultValues: {
            product_id: product_id,
            image: [],
            description,
            price,
            stock,
            name,
        }
    })

    const { handleSubmit: DeletHandleSubmit } = useFormHook({
        schema: DeleteProductSchema, defaultValues: { product_id: product_id }
    })

    const onHandleSubmitDelete: SubmitHandler<DeleteProductFormField> = (data) => {

        console.log(data)
        DeleteMutation.mutate({}, {
            onSuccess: () => {
                message.success("Successfully Deleted")
                window.location.reload()
            },
            onError: (err) => {
                console.log(err)
                message.error("There is an error while creating")
            }
        })

    };


    const onHandleSubmitEdit: SubmitHandler<UpdateProductFormField> = (data) => {

        try {
            const formData = new FormData();

            formData.append("name", data.name);
            formData.append("description", data.description);
            formData.append("price", String(data.price));
            formData.append("stock", String(data.stock));

            data.image?.forEach((file) => {
                formData.append("image", file);
            });

            EditMutation.mutate(formData, {
                onSuccess: () => {
                    message.success("Successfully updated")
                    window.location.reload()
                },
                onError: (err) => {
                    console.log(err)
                    message.error("There is an error while creating")
                }
            })
        }

        catch (error) {
            console.log("There is something wrong while updating: ", error)
        }


    }

    return (
        <>
            <Card
                style={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    height: "350px"
                }}
            >
                <div
                    style={{
                        height: 200,
                        background: "#ddd",
                        borderRadius: 5,
                        marginBottom: 8,
                        position: "relative"
                    }}
                >
                    <Image src={image} alt="" layout='fill' style={{ borderRadius: 5, objectFit: "cover" }} />
                </div>

                <Divider />

                <Flex justify="space-between" align="center" gap={8}>
                    <b style={{ fontSize: "14px" }}>{name}</b>

                    <Flex gap={4}>
                        {hasPermission2("delete.products") && <>
                            <Button onClick={toggleModalDelete} danger size="middle" icon={<DeleteOutlined />} />
                        </>}
                        {hasPermission2("update.products") && <>
                            <Button onClick={toggleModalEdit} size="middle" icon={<EditOutlined />} /></>}
                    </Flex>
                </Flex>
            </Card>

            <ModalForm
                title="Do you want to delete this item?"
                value={isModalDelete}
                onClose={toggleModalDelete}
                handleSubmit={DeletHandleSubmit}
                onHandleSubmit={onHandleSubmitDelete}
            >
                Do you want to delete <b>{name}</b>? Once you delete this, it cannot be reverted.
            </ModalForm>
            <ModalForm
                title='Do you want to edit it'
                value={isModalEdit}
                onClose={toggleModalEdit}
                handleSubmit={EditHandleSubmit}
                onHandleSubmit={onHandleSubmitEdit}
                width={750}
            >

                <Space orientation='vertical' style={{ width: "100%" }}>
                    <Fileupload
                        control={control}
                        label='Upload Image'
                        name='image'
                        accept='.jpg,.png,.webp'
                        isRequired={true}
                        multiple
                    />


                    <InputProps
                        register={register}
                        error={errors.name}
                        isRequired={true}
                        label="Name"
                        name="name"
                    />

                    <InputProps
                        register={register}
                        error={errors.price}
                        isRequired={true}
                        label="Price"
                        name="price"
                        type='number'
                    />
                    <InputProps
                        register={register}
                        error={errors.stock}
                        isRequired={true}
                        label="Stock"
                        name="stock"
                        type='number'
                    />

                    <Textarea
                        placeholder={''}
                        rows={8}
                        isRequired={true}
                        label={'Description'}
                        name={'description'}
                        error={errors.description}
                        register={register}
                    />
                </Space>
            </ModalForm>
        </>
    )
}
