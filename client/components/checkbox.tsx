import React from 'react'
import { PrimaryFont } from '@/lib/typography/index'
import { Checkbox } from 'antd'
import type { CheckboxChangeEvent } from 'antd/es/checkbox'

interface Props {
    onChange: (e: CheckboxChangeEvent) => void
    checked: boolean,
    label: string
}

export default function CheckboxProps({ checked, onChange, label }: Props) {
    return (
        <Checkbox checked={checked} onChange={onChange}>
            <span className={PrimaryFont.className}>{label}</span>
        </Checkbox>
    )
}
