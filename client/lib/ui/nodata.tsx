
import { InboxOutlined } from '@ant-design/icons'
import { Empty } from 'antd'
import React from 'react'
import { PrimaryFont } from '../typography'

export default function NoData() {
    return (
        <Empty
            style={{
                width: "100%",
                margin: 0,
            }}
            description={
                <span className={PrimaryFont.className} style={{ color: '#595959', fontSize: '16px' }}>
                    No data available
                </span>
            }
        >
        </Empty>
    )
}
