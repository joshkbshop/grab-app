"use client"

import { useEffect } from 'react'
import { Row, Col, message } from 'antd'
import { motion } from 'motion/react'
import { useState } from 'react'
import { SubmitHandler } from 'react-hook-form'


//component

import Textarea from '@/components/textarea'
import InputPropsHTML from '@/components/input'

//lib & hook
import useFormMutation from '@/lib/hooks/useMutation'
import useMounted from '@/lib/hooks/useMounted'
import useFormHook from '@/lib/hooks/useFormHook'
import Template from '@/lib/ui/template'
import RoleCard from './card'
import { RolesFormField } from '@/lib/types'
import { getAccessToken } from '@/lib/util/accessToken'
import { RoleSchema } from '@/lib/validation/role.validation'
import { useGetRole } from '@/lib/hooks/form/roles/role.query'
import { SearchProps } from 'antd/es/input'
import SpinLoading from '@/lib/loading/loading'
import useSocket from '@/lib/hooks/useSocket'

export default function RolesPermission() {

    const mounted = useMounted()
    const socket = useSocket()
    const [authorization] = useState<string | null>(getAccessToken)
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false)
    const [search, setSearch] = useState("");
    const [sortBy, setSortBy] = useState<string>("desc")
    const [orderBy, setOrderBy] = useState<string>("created_at");
    const [limit, setLimit] = useState<number>(20)
    const [after, setAfter] = useState<string | null>("")

    const onHandleModal = () => {
        setIsModalOpen(() => !isModalOpen)
    }


    const { data, isLoading, refetch } = useGetRole({
        limit,
        orderBy,
        sortBy,
        after,
        authorization,
        search
    })


    const { register, errors, handleSubmit } = useFormHook({
        schema: RoleSchema,
        defaultValues: {
            name: "",
            description: "",
        }
    })


    useEffect(() => {
        const handleUpdate = () => refetch();
        socket.on("role:create", handleUpdate)
        socket.on("role:update", handleUpdate)
        socket.on("role:delete", handleUpdate);

        return () => {
            socket.off("role:create", handleUpdate)
            socket.off("role:update", handleUpdate)
            socket.off("role:delete", handleUpdate)
        }

    }, [socket, refetch])

    const mutation = useFormMutation<RolesFormField>({
        key: ["CreateRole"],
        method: "POST",
        url: "maintenance/roles/createRole",
        headers: {
            "x-api-version": process.env.NEXT_PUBLIC_X_API_VERSION,
            "x-api-key": process.env.NEXT_PUBLIC_X_API_KEY,
            "Authorization": `Bearer ${authorization}`
        }
    })

    const onHandleSubmit: SubmitHandler<RolesFormField> = (data) => {

        try {

            mutation.mutate({
                name: data.name,
                description: data.description
            }, {
                onSuccess: () => {
                    message.success("Succesfully created")
                },
                onError: () => {

                    message.success("There is an error while creating")
                }
            })

        }
        catch (error) {
            console.log("There is something while creating", error)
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
                        { label: "A-Z: Role Name", key: "name_asc", value: "name|asc" },
                        { label: "Z-A: Role Name", key: "name_desc", value: "name|desc" },
                        { label: "Latest: Date Created", key: "created_at_desc", value: "created_at|desc" },
                        { label: "Oldest: Date Created", key: "created_at_asc", value: "created_at|asc" }
                    ]
                }
            ]}
            modalTitle='ADD NEW ROLE'
            isModalOpen={isModalOpen}
            onHandleAddNew={onHandleModal}
            handleSubmit={handleSubmit}
            onHandleSubmit={onHandleSubmit}
            modalChildren={
                <>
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
                </>
            }
        >
            {isLoading ? <SpinLoading /> :

                <Row gutter={[16, 16]}>
                    {data?.data.edges.map(({ node }, index: number) => (
                        <Col
                            key={node.role_id}
                            xs={24}
                            sm={12}
                            md={12}
                            lg={12  }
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
                                <RoleCard role_id={node.role_id} name={node.name} description={node.description} slug={node.slug} />
                            </motion.div>
                        </Col>
                    ))}
                </Row>
            }
        </Template>
    )
}
