import React from 'react'
import { Flex, Avatar, Card } from 'antd'
export default function Profile() {
    return (
        <Card style={{ border: "0", borderRadius: "0" }}>
            <Flex align='center' justify='space-between'>
                <span style={{ fontSize: "16px" }}>John Doe</span>
                <Avatar size={"large"} />
            </Flex>
        </Card>
    )
}
