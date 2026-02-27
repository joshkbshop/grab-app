/* eslint-disable react-hooks/set-state-in-effect */
"use client"
import { useEffect, useState } from 'react'
import { Col, Row, message, Space, Button } from 'antd'
import { useParams } from 'next/navigation'
import { motion } from 'motion/react'
import { SubmitHandler, useFieldArray } from 'react-hook-form'
import { MinusCircleOutlined, PlusOutlined } from '@ant-design/icons'


//component
import InputPropsHTML from '@/components/input'
import Textarea from '@/components/textarea'

//lib & hook
import useMounted from '@/lib/hooks/useMounted'
import useFormHook from '@/lib/hooks/useFormHook'
import useFormMutation from '@/lib/hooks/useMutation'
import useSocket from '@/lib/hooks/useSocket';
import ServiceCard from './card'
import Template from '@/lib/ui/template';
import { CreateServiceSchema } from '@/lib/validation/service.validation'
import { CreateServiceFormField } from '@/lib/types'
import { getAccessToken } from '@/lib/util/accessToken'
import { SearchProps } from 'antd/es/input'
import { useGetService } from '@/lib/hooks/form/service/service.query'
import { useGetCategory } from '@/lib/hooks/form/categories/categories.query'
import SpinLoading from '@/lib/loading/loading'


export default function ServicePage() {
    const { slug } = useParams()

    const mounted = useMounted()
    const socket = useSocket()
    const [search, setSearch] = useState<string>("")
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false)
    const [authorization] = useState<string | null>(getAccessToken)
    const [limit, setLimit] = useState<number>(20)
    const [after, setAfter] = useState<string | null>("")
    const [sortBy, setSortBy] = useState<string>("desc")
    const [orderBy, setOrderBy] = useState<string>("created_at");


    const { data, isLoading, refetch, } = useGetService({
        sortBy,
        orderBy,
        limit,
        search,
        after,
        authorization,
        slug: String(slug ?? "")
    })

    const { data: CategoryData } = useGetCategory({
        slug: String(slug ?? ""),
        authorization,
    })

    const { register, errors, handleSubmit, control, reset } = useFormHook({
        schema: CreateServiceSchema,
        defaultValues: {
            name: "",
            description: "",
            category_id: "",
            duration_price: [{ duration: 0, price: 0 }]
        }
    })

    const { fields, append, remove } = useFieldArray({
        name: "duration_price",
        control
    })



    useEffect(() => {
        if (CategoryData?.data?.category_id) {
            reset({
                name: "",
                description: "",
                category_id: CategoryData.data.category_id,
                duration_price: [{ duration: 0, price: 0 }]
            })
        }
    }, [CategoryData, reset])



    const mutation = useFormMutation<CreateServiceFormField>({
        key: ["CreateService"],
        method: "POST",
        url: "maintenance/category/services/createService",
        headers: {
            "x-api-version": process.env.NEXT_PUBLIC_X_API_VERSION,
            "x-api-key": process.env.NEXT_PUBLIC_X_API_KEY,
            "Authorization": `Bearer ${authorization}`
        }
    })

    const onHandleModal = () => {
        setIsModalOpen((prev) => !prev)
    }

    const onHandleSubmit: SubmitHandler<CreateServiceFormField> = (data) => {

        try {
            mutation.mutate({
                name: data.name,
                description: data.description,
                category_id: data.category_id,
                duration_price: data.duration_price
            }, {
                onSuccess: () => {
                    message.success("Succesfully create")
                },
                onError: () => {

                    message.error("There is an error while creating")
                }
            })
        }
        catch (error) {
            console.log("There is something while creating", error)
        }
    }
    const selectKeyToSetter: Record<string, (value: unknown, key?: string) => void> = {
        filtering_desc_asc: (value) => {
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

    useEffect(() => {
        const handleUpdate = () => refetch();

        socket.on("service:created", handleUpdate);
        socket.on("service:updated", handleUpdate);
        socket.on("service:deleted", handleUpdate);

        return () => {
            socket.off("service:created", handleUpdate);
            socket.off("service:updated", handleUpdate);
            socket.off("service:deleted", handleUpdate);
        };
    }, [socket, refetch])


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
                        { label: "A-Z: Service Name", key: "name_asc", value: "name|asc" },
                        { label: "Z-A: Service Name", key: "name_desc", value: "name|desc" },
                        { label: "Latest: Date Created", key: "created_at_desc", value: "created_at|desc" },
                        { label: "Oldest: Date Created", key: "created_at_asc", value: "created_at|asc" }
                    ]
                }
            ]}
            onHandleAddNew={onHandleModal} isModalOpen={isModalOpen}
            handleSubmit={handleSubmit}
            onHandleSubmit={onHandleSubmit}
            modalTitle='ADD NEW SERVICE'
            modalChildren={
                <>
                    <InputPropsHTML
                        register={register}
                        error={errors.name}
                        isRequired={true}
                        label="Service Name"
                        name="name"
                    />
                    <Textarea
                        isRequired={false}
                        label='Service Description'
                        name='description'
                        placeholder=''
                        register={register}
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
                            <div style={{ flex: 1 }}>
                                <InputPropsHTML
                                    label="Duration"
                                    placeholder="Duration"
                                    name={`duration_price.${index}.duration`}
                                    register={register}
                                    error={errors?.duration_price?.[index]?.duration}
                                />
                            </div>

                            <div style={{ flex: 1 }}>
                                <InputPropsHTML
                                    label="Price"
                                    type="number"
                                    placeholder="Price"

                                    name={`duration_price.${index}.price`}
                                    register={register}
                                    error={errors?.duration_price?.[index]?.price}
                                />
                            </div>

                            <Button
                                danger
                                shape="circle"
                                icon={<MinusCircleOutlined />}
                                onClick={() => remove(index)}
                                disabled={fields.length === 1}
                            />
                        </Space>
                    ))}
                    <Space>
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
                    </Space>
                </>
            }

        >
            {isLoading ? (
                <SpinLoading />
            ) : (
                <Row gutter={[16, 16]}>
                    {data?.data.edges.map(({ node }, index: number) => (
                        <Col
                            key={node.service_id}
                            xs={24}
                            sm={12}
                            md={12}
                            lg={12}
                            xl={8}
                        >
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{
                                    delay: Math.min(index * 0.05, 0.5),
                                    duration: 0.3
                                }}
                            >
                                <ServiceCard
                                    service_id={node.service_id}
                                    name={node.name}
                                    description={node.description}
                                    duration_price={node.DurationPrice}
                                />
                            </motion.div>
                        </Col>
                    ))}
                </Row>
            )}
        </Template>
    )
}
