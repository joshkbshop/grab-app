/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"


import React, { useState, useEffect } from 'react'
import useFormHook from '@/lib/hooks/useFormHook'
import { Space, Card, Flex, Button, Divider, Col, Avatar, Badge, Tag, Row, Modal, Typography, message } from 'antd'
import { WarningOutlined, CheckCircleOutlined, CloseCircleOutlined, EnvironmentOutlined, ClockCircleOutlined } from '@ant-design/icons'
import {
  DesktopOutlined,
  MobileOutlined,
  TabletOutlined,
} from '@ant-design/icons';

const { Title, Text } = Typography

//components
import InputPropsHTML from '@/components/input'
import NoData from '../nodata'

// lib and hook
import { UserPassword } from '@/lib/validation/user.validation'
import { PrimaryFont } from '@/lib/typography'

import { format } from 'date-fns'
import { useGetUserById } from '@/lib/hooks/form/user/user.query'
import { getAccessToken } from '@/lib/util/accessToken'
import getLocalStorage from '@/lib/util/localStorage'
import useFormMutation from '@/lib/hooks/useMutation'
import { SubmitHandler } from 'react-hook-form'
import { UserPasswordFormField } from '@/lib/types'
import { useRouter } from 'next/navigation'
import { deleteCookie } from 'cookies-next'

export default function Security() {
  const router = useRouter()
  const [authorization] = useState<string | null>(getAccessToken())


  const { handleSubmit: HandleSubmitPassword, register, errors } = useFormHook({
    schema: UserPassword,
    defaultValues: {
      password: ""
    }
  })
  const users = getLocalStorage();
  const { data } = useGetUserById({
    user_id: String(users?.user_id ?? ""),
    authorization
  })


  const [windowWidth, setWindowWidth] = useState(typeof window !== "undefined" ? window.innerWidth : 1024);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [windowWidth]);

  const getDeviceIcon = (deviceType: string) => {
    const iconProps = { style: { fontSize: '24px' } };
    switch (deviceType?.toLowerCase()) {
      case 'mobile':
        return <MobileOutlined {...iconProps} />;
      case 'tablet':
        return <TabletOutlined {...iconProps} />;
      default:
        return <DesktopOutlined {...iconProps} />;
    }
  };

  const UserDeleteMutation = useFormMutation({
    key: ["DeleteUserMutation", users?.user_id],
    method: "PATCH",
    url: `users/update/${users?.user_id}`,
    headers: {
      "x-api-version": process.env.NEXT_PUBLIC_X_API_VERSION,
      "x-api-key": process.env.NEXT_PUBLIC_X_API_KEY,
      Authorization: `Bearer ${authorization}`,
    },
  })

  const onDeleteUserAccount = () => {
    UserDeleteMutation.mutate(undefined, {
      onSuccess: () => {
        message.success("Successfully deleted account")
        deleteCookie("access_token")
        router.push("/")
      },
      onError: () => message.error("There is something wrong while deleting")
    })
  }

  const deletionToggle = () => {
    Modal.confirm({
      title: "Deletion of Account",
      content: "Once your account is deleted, all your personal information, settings, and activity data will be permanently removed.This action is irreversible and cannot be undone.",
      okText: "Confirm",
      centered: true,
      onOk: onDeleteUserAccount,
      width: windowWidth <= 768 ? "auto" : 650,
      style: {
        fontSize: 18,
        fontFamily: "Poppins",
        padding: 10
      },
    })
  }

  const mutation = useFormMutation<UserPasswordFormField>({
    key: ["Password", data?.data.user_id],
    method: "PATCH",
    url: `users/userPassword/${data?.data.user_id}`,
    headers: {
      "x-api-version": process.env.NEXT_PUBLIC_X_API_VERSION,
      "x-api-key": process.env.NEXT_PUBLIC_X_API_KEY,
      Authorization: `Bearer ${authorization}`,
    },
  })

  const onHandelSubmit: SubmitHandler<UserPasswordFormField> = (data) => {
    mutation.mutate({
      email: data?.email,
      password: data.password,
    }, {
      onSuccess: () => message.success("Password is already updated"),
      onError: () => message.error("There is something wrong while updating")
    })
  }






  return (
    <Space size={"middle"} orientation='vertical' style={{ width: "100%" }}>
      <h2 className={PrimaryFont.className}>Security</h2>
      <Card>
        <Space orientation='vertical' style={{ width: "100%" }} size={40}>

          <Space size={40} style={{ width: "100%" }} orientation='vertical'>
            <Space orientation='vertical' style={{ width: "100%" }}>
              <InputPropsHTML
                register={register}
                label='Email Address'
                disabled={true}
                name='email'
                error={errors.email}
                placeholder={data?.data.email}
              />
              <Space size={"small"}>
                <WarningOutlined style={{ fontSize: 20, color: "#faad14" }} />
                <span className={PrimaryFont.className} style={{ fontSize: 12, fontStyle: "italic" }}>Your email address cannot be changed because it is used for account identification.</span>
              </Space>
            </Space>
            <Space style={{ width: "100%" }} size={"small"} orientation='vertical'>
              <h2 style={{ fontSize: 16 }} className={PrimaryFont.className}>Change Password</h2>
              <form onSubmit={HandleSubmitPassword(onHandelSubmit)}>
                <Space orientation='vertical' style={{ width: "100%" }}>
                  <InputPropsHTML
                    register={register}
                    label=''
                    name='password'
                    error={errors.password}
                    placeholder=''
                    type='password'
                  />
                  <Flex align='end' justify='space-between'>
                    <Space size={"small"}>
                      <span className={PrimaryFont.className} style={{ fontSize: 12, fontStyle: "italic" }}>Last Update: {data?.data.updated_at ? format(new Date(data.data.updated_at), "MMMM dd, yyyy") : "Never"}</span>
                    </Space>
                    <Button htmlType='submit' style={{ height: 45 }}>Update Password</Button>
                  </Flex>
                </Space>
              </form>
            </Space>
          </Space>

          <Divider />
          <Space style={{ width: "100%" }} orientation='vertical'>
            <h2 style={{ fontSize: 16 }} className={PrimaryFont.className}>Activity Sessions</h2>
            <Space style={{ width: "100%" }} orientation='vertical'>
              {data?.data.DeviceSessions.length === 0 ?
                <>
                  <Card>
                    <NoData />
                  </Card>

                </>
                :
                data?.data.DeviceSessions.map(({ device_session_id, browser, device_name, device_type, ip_address, is_active, last_seen
                }) => (
                  <Col style={{ width: "100%" }} xs={24} lg={100} key={device_session_id}>
                    <Card
                      style={{
                        width: "100%",
                        borderRadius: '12px',
                      }}
                    >
                      <Space orientation="vertical" size="middle" style={{ width: '100%' }}>
                        <div style={{ width: "100%", display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                          <Space size="middle">
                            <Avatar
                              size={56}
                              icon={getDeviceIcon(device_type)}
                              style={{
                                backgroundColor: is_active ? '#52c41a20' : '#00000010',
                                color: is_active ? '#52c41a' : '#8c8c8c'
                              }}
                            />
                            <div>
                              <Title level={4} style={{ marginBottom: '4px' }}>
                                {device_name}
                              </Title>
                              <Text type="secondary">{browser}</Text>
                            </div>
                          </Space>

                          <Badge
                            status={is_active ? "success" : "default"}
                            text={
                              <Tag
                                icon={is_active ? <CheckCircleOutlined /> : <CloseCircleOutlined />}
                                color={is_active ? "success" : "default"}
                              >
                                {is_active ? 'Active' : 'Inactive'}
                              </Tag>
                            }
                          />
                        </div>

                        <div style={{
                          paddingTop: '16px',
                          borderTop: '1px solid #f0f0f0'
                        }}>
                          <Row gutter={[16, 16]}>
                            <Col span={12}>
                              <Space orientation="vertical" size={4}>
                                <Space>
                                  <EnvironmentOutlined style={{ color: '#8c8c8c' }} />
                                  <Text type="secondary" strong style={{ fontSize: '12px' }}>
                                    IP ADDRESS
                                  </Text>
                                </Space>
                                <Text code style={{ fontSize: '14px' }}>
                                  {ip_address}
                                </Text>
                              </Space>
                            </Col>

                            <Col span={12}>
                              <Space orientation="vertical" size={4}>
                                <Text type="secondary" strong style={{ fontSize: '12px' }}>
                                  DEVICE TYPE
                                </Text>
                                <Text style={{ fontSize: '14px', textTransform: 'capitalize' }}>
                                  {device_type}
                                </Text>
                              </Space>
                            </Col>

                            <Col span={24}>
                              <Space orientation="vertical" size={4}>
                                <Space>
                                  <ClockCircleOutlined style={{ color: '#8c8c8c' }} />
                                  <Text type="secondary" strong style={{ fontSize: '12px' }}>
                                    LAST SEEN
                                  </Text>
                                </Space>
                                <Text style={{ fontSize: '14px' }}>
                                  {format(new Date(last_seen), "MMMM dd, yyyy")}
                                </Text>
                              </Space>
                            </Col>
                          </Row>
                        </div>
                      </Space>
                    </Card>
                  </Col>
                ))}
            </Space>
          </Space>
          <Divider />
          <Space style={{ width: "100%" }} orientation='vertical'>
            <h2 style={{ fontSize: 16 }} className={PrimaryFont.className}>Audit Log</h2>
            {data?.data.Logs.length === 0 ?
              <>
                <Card>
                  <NoData />
                </Card>

              </> : null}
          </Space>

          <Divider />
          <Space style={{ width: "100%" }} orientation='vertical'>
            <h2 style={{ fontSize: 16 }} className={PrimaryFont.className}>Deletion of Account</h2>

            <Space style={{ width: "100%" }} size={"small"} orientation='vertical'>


              <Button
                onClick={deletionToggle}
                style={{
                  background: "#A71B1B", padding: "22px 15px"
                }}>
                < span style={{ color: "#fff" }} className={PrimaryFont.className}>Delete Account</span>
              </Button>
            </Space>
          </Space>
        </Space>
      </Card >
    </Space >
  )
}
