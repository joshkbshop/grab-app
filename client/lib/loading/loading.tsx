import { Flex, Spin } from 'antd'
import React from 'react'

export default function SpinLoading() {
    return (
        <Flex justify="center" align="center" style={{ height: "50vh", width: "100%" }}>
            <Spin size="large" styles={{
                indicator: {
                    color: "#5B3721"
                }
            }} />
        </Flex>
    )
}
