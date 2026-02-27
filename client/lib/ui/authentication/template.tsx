/* eslint-disable react-hooks/set-state-in-effect */
"use client"

import React, { useState, useEffect, ReactNode } from 'react'
import Image from 'next/image';


//lib &hook
import { headings } from '@/lib/heading';
import { PrimaryFont } from '@/lib/typography';

interface Props {
    children: ReactNode
}

export default function AuthTemplate({ children }: Props) {


    const [page, setPage] = useState<number>(0);
    const [windowWidth, setWindowWidth] = useState(0)

    useEffect(() => {
        // Initialize width on client side
        setWindowWidth(window.innerWidth);

        const handleResize = () => {
            setWindowWidth(window.innerWidth);
        };

        window.addEventListener("resize", handleResize);

        return () => {
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    useEffect(() => {
        const timer = setTimeout(() => {
            setPage((prev) => (prev + 1) % headings.length);
        }, 3000);

        return () => clearTimeout(timer);
    }, [page]);
    return (
        <div
            style={{
                width: "100%",
                height: "100vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
            }}
        >
            <div style={{
                width: "100%",
                height: "100vh",
                padding: "5rem 2rem",
                textAlign: "center",
                display: windowWidth >= 1085 ? "flex" : "none",
                flexDirection: "column",
                justifyContent: "flex-end",
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
                position: "relative",
            }}>
                <Image src={'/assets/am1-scaled.png'} layout="fill" alt="" style={{
                    objectFit: "cover",
                    zIndex: -1
                }} />

                <div style={{
                    padding: "3rem 4rem"
                }}>
                    <h2 style={{ color: "#fff", fontWeight: "bolder", fontSize: 26 }} className={PrimaryFont.className}>
                        {headings[page].title}
                    </h2>
                    <p style={{ color: "#fff", fontWeight: "bolder", fontSize: 16 }} className={PrimaryFont.className}>
                        {headings[page].description}
                    </p>
                </div>

            </div>
            <div style={{
                width: "100%",
                height: "100vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
            }}
            >
                {children}
            </div>
        </div>
    )
}
