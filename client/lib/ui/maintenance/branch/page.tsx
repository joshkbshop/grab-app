"use client"
import { Row, Col, Spin, Flex, message } from 'antd'
import { motion } from 'motion/react'
import { useState } from 'react'
import { SubmitHandler } from 'react-hook-form'

//component
import ModalForm from '@/components/modal'
import InputPropsHTML from '@/components/input'

//lib & hook
import useMounted from '@/lib/hooks/useMounted'
import useFormHook from '@/lib/hooks/useFormHook'
import useFormMutation from '@/lib/hooks/useMutation'
import Template from '@/lib/ui/template'
import BranchCard from './card'
import { getAccessToken } from '@/lib/util/accessToken'
import { BranchFormField } from '@/lib/types'
import { useGetBranch } from '@/lib/hooks/form/branch/branch.query'
import { BranchSchema } from '@/lib/validation/branch.validation'
import { SearchProps } from 'antd/es/input'
import SpinLoading from '@/lib/loading/loading'

export default function BranchPage() {

    const mounted = useMounted()

    const [search, setSearch] = useState<string>("")
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false)
    const [authorization] = useState<string | null>(getAccessToken)
    const [limit, setLimit] = useState<number>(20)
    const [sortBy, setSortBy] = useState<string>("desc")
    const [orderBy, setOrderBy] = useState<string>("created_at");
    const [after, setAfter] = useState<string | null>("")

    const { data, isLoading } = useGetBranch({
        limit,
        orderBy,
        sortBy,
        authorization,
        search,
        after
    })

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
        setSearch(value);
        setAfter(null)
    }

    const mutation = useFormMutation<BranchFormField>({
        key: ["CreateBranch"],
        method: "POST",
        url: "maintenance/branches/createBranch",
        headers: {
            "x-api-version": process.env.NEXT_PUBLIC_X_API_VERSION,
            "x-api-key": process.env.NEXT_PUBLIC_X_API_KEY,
            "Authorization": `Bearer ${authorization}`
        }
    })


    const { errors, register, handleSubmit } = useFormHook({
        schema: BranchSchema,

    })

    console.log(errors)

    const onHandleModal = () => {
        setIsModalOpen((prev) => !prev)
    }


    const onHandleSubmitData: SubmitHandler<BranchFormField> = async (data) => {

        try {
            mutation.mutate({
                cellphone: data.cellphone,
                location: data.location,
                name: data.name,
                offer: data.offer,
                telephone: data.telephone
            }, {
                onSuccess: () => {
                    message.success("Succesfully updated")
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
                        { label: "A-Z: Branch Name", key: "name_asc", value: "name|asc" },
                        { label: "Z-A: Branch Name", key: "name_desc", value: "name|desc" },
                        { label: "Latest: Date Created", key: "created_at_desc", value: "created_at|desc" },
                        { label: "Oldest: Date Created", key: "created_at_asc", value: "created_at|asc" }
                    ]
                }
            ]}
            onHandleAddNew={onHandleModal} isModalOpen={isModalOpen}
            handleSubmit={handleSubmit}
            onHandleSubmit={onHandleSubmitData}
            modalTitle='ADD NEW BRANCH'
            modalChildren={
                <>
                    <InputPropsHTML
                        register={register}
                        error={errors.name}
                        isRequired={true}
                        label="Branch Name"
                        name="name"
                    />
                    <InputPropsHTML
                        register={register}
                        error={errors.location}
                        isRequired={true}
                        label="Location"
                        name="location"
                    />
                    <InputPropsHTML
                        register={register}
                        error={errors.offer}
                        isRequired={true}
                        label="Offer"
                        name="offer"
                    />
                    <InputPropsHTML
                        register={register}
                        error={errors.cellphone}
                        isRequired={true}
                        label="Cellphone"
                        name="cellphone"
                    />
                    <InputPropsHTML
                        register={register}
                        error={errors.telephone}
                        isRequired={true}
                        label="Telephone"
                        name="telephone"
                    />

                </>
            }

        >
            {isLoading ? (
                <SpinLoading />
            ) :
                <Row gutter={[16, 16]}>
                    {data?.data.edges.map(({ node }, index: number) => (
                        <Col
                            key={index}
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
                                <BranchCard
                                    cellphone={node.cellphone}
                                    name={node.name}
                                    offer={node.offer}
                                    telephone={node.telephone}
                                    location={node.location}
                                    branchID={node.branch_id}
                                />
                            </motion.div>
                        </Col>
                    ))}
                </Row>
            }


        </Template>
    )
}
