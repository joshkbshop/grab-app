"use client"

import React, { useState, useEffect } from 'react'
import { Document, Page, pdfjs } from 'react-pdf'
import { Card, Row, Col, Button, Typography } from 'antd'
import { LeftOutlined, RightOutlined } from '@ant-design/icons'

import 'react-pdf/dist/Page/TextLayer.css';
import 'react-pdf/dist/Page/AnnotationLayer.css';

pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

const { Text } = Typography

export default function PDFViewer({ urlFile }: { urlFile: string }) {
    const [numPages, setNumPages] = useState<number>(0)
    const [pageNumber, setPageNumber] = useState<number>(1)
    const [ready, setReady] = useState(false)

    const onDocumentLoadSuccess = ({ numPages }: { numPages: number }) => {
        setNumPages(numPages)
        setPageNumber(1)
    }

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setReady(true)
    }, [])
    if (!ready) return null
    return (
        <Card style={{ maxWidth: 800, margin: '24px auto' }}>
            <Document
                error
                file={{
                    url: urlFile
                }}
                onLoadSuccess={onDocumentLoadSuccess}
            >
                <Page pageNumber={pageNumber} width={760} />
            </Document>

            <Row justify="space-between" align="middle" style={{ marginTop: 16 }}>
                <Col>
                    <Button
                        icon={<LeftOutlined />}
                        onClick={() => setPageNumber((prev) => Math.max(prev - 1, 1))}
                        disabled={pageNumber <= 1}
                    >
                        Previous
                    </Button>
                </Col>

                <Col>
                    <Text>
                        Page {pageNumber} of {numPages}
                    </Text>
                </Col>

                <Col>
                    <Button
                        icon={<RightOutlined />}
                        onClick={() => setPageNumber((prev) => Math.min(prev + 1, numPages))}
                        disabled={pageNumber >= numPages}
                    >
                        Next
                    </Button>
                </Col>
            </Row>
        </Card>
    )
}
