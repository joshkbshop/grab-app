"use client"

import { useEffect, useState } from 'react'
import { Col, message, Row, Space } from 'antd'
import { motion } from 'motion/react'
import { SubmitHandler } from 'react-hook-form'


//components
import Fileupload from "@/components/upload";
import InputPropsHTML from '@/components/input'
import Textarea from '@/components/textarea'


//lib & hooks
import useFormMutation from '@/lib/hooks/useMutation'
import useFormHook from '@/lib/hooks/useFormHook'
import Template from '@/lib/ui/template'
import useMounted from '@/lib/hooks/useMounted'
import ProductCard from './card'
import { CreateProductSchema } from '@/lib/validation/product.validation'
import { CreateProductFormField } from '@/lib/types'
import { getAccessToken } from '@/lib/util/accessToken'
import { useGetProduct } from '@/lib/hooks/form/product/product.query'
import { SearchProps } from 'antd/es/input'
import SpinLoading from '@/lib/loading/loading'
import useSocket from '@/lib/hooks/useSocket'


export default function ProductPage() {


    const mounted = useMounted()
    const socket = useSocket();
    const [search, setSearch] = useState<string>("")
    const [authorization] = useState<string | null>(getAccessToken)
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
    const [sortBy, setSortBy] = useState<string>("desc")
    const [orderBy, setOrderBy] = useState<string>("created_at");
    const [limit, setLimit] = useState<number>(20);
    const [after, setAfter] = useState<string | null>("");

    const { data, isLoading, refetch } = useGetProduct({
        limit,
        orderBy,
        sortBy, authorization, search, after
    })


    const onHandleModal = () => {
        setIsModalOpen(() => !isModalOpen)
    }

    const { register, errors, handleSubmit, control } = useFormHook({
        schema: CreateProductSchema,
        defaultValues: {
            image: [],
            description: "",
            name: "",
            price: 0,
            stock: 0
        }
    })



    useEffect(() => {
        const handleUpdate = () => refetch()

        socket.on("product:create", handleUpdate);
        socket.on("product:update", handleUpdate);

        return () => {
            socket.off("product:created", handleUpdate);
            socket.off("product:updated", handleUpdate);
            socket.off("product:deleted", handleUpdate)
        }
    }, [socket, refetch])


    const mutation = useFormMutation<FormData, CreateProductFormField>({
        key: ["CreateProduct"],
        method: "POST",
        url: "products/createProduct",
        headers: {
            "x-api-version": process.env.NEXT_PUBLIC_X_API_VERSION,
            "x-api-key": process.env.NEXT_PUBLIC_X_API_KEY,
            "Authorization": `Bearer ${authorization}`
        }
    })

    const onHandleSubmit: SubmitHandler<CreateProductFormField> = (data) => {

        console.log(data)
        try {
            const formData = new FormData();

            formData.append("name", data.name);
            formData.append("description", data.description);
            formData.append("price", String(data.price));
            formData.append("stock", String(data.stock));

            data.image?.forEach((file) => {
                formData.append("image", file);
            });

            mutation.mutate(formData, {
                onSuccess() {
                    message.success("Successfully created");
                    window.location.reload();
                },
                onError() {
                    message.error("There is something wrong while creating");
                },
            });
        }

        catch (error) {
            console.log("There is something wrong while creating: ", error)
        }
    }

    const selectKeyToSetter: Record<string, (value: unknown, key?: string) => void> = {
        filtering_desc_asc: (value, key) => {
            const str = typeof value === "string" ? value : "created_at|desc";
            const [orderBy, sortBy] = str.split("|");
            setOrderBy(orderBy);
            setSortBy(sortBy);
            setAfter(null);
        },
        sortBy: (value) => {
            if (typeof value === "string") setSortBy(value)
        },
        orderBy: (value) => {
            if (typeof value === "string") setOrderBy(value)
        },
        limit: (value) => {
            const num = typeof value === "number" ? value : parseInt(String(value), 10)

            if (!isNaN(num)) setLimit(num)
        },
    };


    const handleSelectChange = (key: string, value: unknown) => {
        selectKeyToSetter[key]?.(value, key);
    };


    const handleSearch: SearchProps["onSearch"] = (value) => {
        setSearch(value)
        setAfter(null)
    }


    if (!mounted) {
        return (
            <SpinLoading />
        );
    }

    return (
        <Template
            onSearch={handleSearch}
            onSelectChange={handleSelectChange}
            selectFilter={[
                {
                    key: "filtering_desc_asc",
                    label: "Filtering & Sorting",
                    type: "select",
                    options: [
                        { label: "A-Z: Name", key: "name_asc", value: "name|asc" },
                        { label: "Z-A: Name", key: "name_desc", value: "name|desc" },
                        { label: "Latest: Date Created", key: "created_at_desc", value: "created_at|desc" },
                        { label: "Oldest: Date Created", key: "created_at_asc", value: "created_at|asc" }
                    ]
                }
            ]}
            modalTitle='ADD NEW PRODUCT'
            handleSubmit={handleSubmit}
            onHandleSubmit={onHandleSubmit}
            isModalOpen={isModalOpen}
            onHandleAddNew={onHandleModal}

            modalChildren={
                <>
                    <Space orientation='vertical' style={{ width: "100%" }}>

                        <Fileupload
                            control={control}
                            label='Upload Image'
                            name='image'
                            accept='.jpg,.png,.webp'
                            isRequired={true}
                            multiple
                        />

                        <InputPropsHTML
                            register={register}
                            error={errors.name}
                            isRequired={true}
                            label="Name"
                            name="name"
                        />

                        <InputPropsHTML
                            register={register}
                            error={errors.price}
                            isRequired={true}
                            label="Price"
                            name="price"
                            type='number'
                        />
                        <InputPropsHTML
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
                </>
            }
        >
            {isLoading ? <SpinLoading /> :
                <Row gutter={[16, 16]}>
                    {data?.data.edges.map(({ node }, index: number) => (
                        <Col
                            key={node.product_id}
                            xs={24}
                            sm={12}
                            md={8}
                            lg={8}
                            xl={6}
                        >
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{
                                    delay: Math.min(index * 0.05, 0.5),
                                    duration: 0.3
                                }}
                            >
                                <ProductCard
                                    image={node.media?.[0]?.url ?? "/default.jpg"}
                                    product_id={node.product_id}
                                    name={node.name}
                                    description={node.description}
                                    stock={node.stock} price={node.price} />
                            </motion.div>


                        </Col>
                    ))}
                </Row>}
        </Template>
    )
}
