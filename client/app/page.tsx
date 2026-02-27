"use client"

import React, { useEffect, useState } from 'react'
import { Button, Card, Typography, Row, Col, Space, Badge, Grid } from 'antd'
import Image from 'next/image'
import {
  UserOutlined,
  TeamOutlined,
  CheckCircleOutlined,
  CalendarOutlined,
  SafetyOutlined,
  GlobalOutlined,
  ArrowRightOutlined,
  StarFilled,
  ThunderboltOutlined,
} from '@ant-design/icons'
import { PrimaryFont } from '@/lib/typography'

const { Title, Paragraph, Text } = Typography
const { useBreakpoint } = Grid
export default function TherapyHomepage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const screen = useBreakpoint()

  const features = [
    {
      icon: <CalendarOutlined style={{ fontSize: 32, color: '#5B3721' }} />,
      title: 'Easy Scheduling',
      description: 'Book sessions at your convenience with our intuitive booking system. Available 24/7.',
      badge: 'Popular'
    },
    {
      icon: <SafetyOutlined style={{ fontSize: 32, color: '#5B3721' }} />,
      title: 'Verified Therapists',
      description: 'All therapists are licensed, certified, and thoroughly vetted professionals.',
      badge: 'Trusted'
    },
    {
      icon: <GlobalOutlined style={{ fontSize: 32, color: '#5B3721' }} />,
      title: 'Anywhere Access',
      description: 'Connect via video, phone, or in-person from anywhere in the world.',
      badge: 'Flexible'
    },
  ]

  const benefits = [
    'Licensed and certified therapists',
    'Flexible scheduling options',
    'Secure and confidential sessions',
    'Affordable pricing plans',
    'Multiple therapy specializations',
    'Easy cancellation and rescheduling'
  ]

  const testimonials = [
    {
      name: "Sarah M.",
      role: "Client",
      rating: 5,
      text: "TherapyConnect helped me find the perfect therapist. The platform is so easy to use!"
    },
    {
      name: "Dr. James K.",
      role: "Therapist",
      rating: 5,
      text: "As a therapist, this platform makes managing my practice seamless. Highly recommend!"
    },
    {
      name: "Maria L.",
      role: "Client",
      rating: 5,
      text: "Finally found a therapist who understands me. The scheduling system is incredibly convenient."
    },
  ]

  return (
    <div style={{ minHeight: '100vh', background: '#fff', overflow: 'hidden' }}>
      <nav style={{
        background: 'rgba(255, 255, 255, 0.98)',
        padding: '20px 40px',
        boxShadow: '0 2px 16px rgba(0,0,0,0.08)',
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        backdropFilter: 'blur(10px)'
      }}>
        <div style={{
          maxWidth: 1200,
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <Image src={'/logo.png'} alt="" height={100} width={180} />
          </div>
          <Space size="large" style={{ display: screen.md ? 'flex' : 'none' }}>
            <Button type="text" href="#features" style={{ fontWeight: 500 }}>Features</Button>
            <Button type="text" href="#how-it-works" style={{ fontWeight: 500 }}>How It Works</Button>
            <Button type="text" href="#testimonials" style={{ fontWeight: 500 }}>Testimonials</Button>
            <Button
              type="default"
              href="/auth/login"
              style={{
                borderColor: '#5B3721',
                color: '#5B3721',
                fontWeight: 600,
                borderRadius: 8
              }}
            >
              Sign In
            </Button>
            <Button
              type="primary"
              href="/auth/register/client"
              style={{
                background: '#5B3721',
                border: 'none',
                fontWeight: 600,
                borderRadius: 8
              }}
            >
              Get Started
            </Button>
          </Space>
        </div>
      </nav>

      {/* Enhanced Hero Section */}
      <section style={{
        background: 'linear-gradient(135deg, #5B3721 0%, #8B5A3C 50%, #5B3721 100%)',
        padding: '120px 40px',
        color: '#fff',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Decorative elements */}
        <div style={{
          position: 'absolute',
          top: -100,
          right: -100,
          width: 400,
          height: 400,
          borderRadius: '50%',
          background: 'rgba(255,255,255,0.05)',
          filter: 'blur(60px)'
        }} />
        <div style={{
          position: 'absolute',
          bottom: -150,
          left: -150,
          width: 500,
          height: 500,
          borderRadius: '50%',
          background: 'rgba(255,255,255,0.05)',
          filter: 'blur(80px)'
        }} />

        <div style={{ maxWidth: 1200, margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <Badge.Ribbon text="Trusted by 10,000+ Users" color="#52c41a" style={{ top: -20, padding: 10 }}>
            <div style={{ paddingTop: 40 }}>
              <Title
                className={PrimaryFont.className}
                level={1}
                style={{
                  color: '#fff',
                  fontSize: 64,
                  marginBottom: 24,
                  fontWeight: 800,
                  lineHeight: 1.2,
                  textShadow: '0 2px 20px rgba(0,0,0,0.2)'
                }}
              >
                Your Journey to <br />
                <span style={{
                  background: 'linear-gradient(90deg, #fff 0%, rgba(255,255,255,0.8) 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}>
                  Better Mental Health
                </span>
              </Title>
            </div>
          </Badge.Ribbon>

          <Paragraph style={{
            fontSize: 22,
            color: 'rgba(255,255,255,0.95)',
            marginBottom: 48,
            maxWidth: 750,
            margin: '0 auto 48px',
            lineHeight: 1.6
          }}>
            Connect with qualified therapists, book sessions effortlessly, and take the first step
            toward a healthier, happier you.
          </Paragraph>

          <Space size="large" style={{ marginBottom: 80 }} wrap>
            <Button
              type="primary"
              size="large"
              href="/auth/register/client"
              icon={<UserOutlined />}
              style={{
                height: 60,
                fontSize: 18,
                fontWeight: 600,
                background: '#fff',
                color: '#5B3721',
                border: 'none',
                borderRadius: 12,
                padding: '0 48px',
                boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
                transition: 'all 0.3s ease'
              }}
            >
              Find a Therapist
            </Button>
            <Button
              size="large"
              href="/auth/register/therapist"
              icon={<TeamOutlined />}
              style={{
                height: 60,
                fontSize: 18,
                fontWeight: 600,
                background: 'rgba(255,255,255,0.1)',
                color: '#fff',
                border: '2px solid rgba(255,255,255,0.9)',
                borderRadius: 12,
                padding: '0 48px',
                backdropFilter: 'blur(10px)',
                transition: 'all 0.3s ease'
              }}
            >
              Join as Therapist
            </Button>
          </Space>

          <Row gutter={[48, 24]} style={{ marginTop: 60 }}>
            <Col xs={24} sm={8}>
              <div style={{
                background: 'rgba(255,255,255,0.1)',
                backdropFilter: 'blur(10px)',
                borderRadius: 16,
                padding: '32px 24px',
                border: '1px solid rgba(255,255,255,0.2)'
              }}>
                <Title level={2} style={{ color: '#fff', margin: 0, fontSize: 48 }}>500+</Title>
                <Text style={{ color: 'rgba(255,255,255,0.9)', fontSize: 16, fontWeight: 500 }}>
                  Verified Therapists
                </Text>
              </div>
            </Col>
            <Col xs={24} sm={8}>
              <div style={{
                background: 'rgba(255,255,255,0.1)',
                backdropFilter: 'blur(10px)',
                borderRadius: 16,
                padding: '32px 24px',
                border: '1px solid rgba(255,255,255,0.2)'
              }}>
                <Title level={2} style={{ color: '#fff', margin: 0, fontSize: 48 }}>10K+</Title>
                <Text style={{ color: 'rgba(255,255,255,0.9)', fontSize: 16, fontWeight: 500 }}>
                  Sessions Completed
                </Text>
              </div>
            </Col>
            <Col xs={24} sm={8}>
              <div style={{
                background: 'rgba(255,255,255,0.1)',
                backdropFilter: 'blur(10px)',
                borderRadius: 16,
                padding: '32px 24px',
                border: '1px solid rgba(255,255,255,0.2)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 4 }}>
                  <Title level={2} style={{ color: '#fff', margin: 0, fontSize: 48 }}>4.9</Title>
                  <StarFilled style={{ color: '#ffd700', fontSize: 32 }} />
                </div>
                <Text style={{ color: 'rgba(255,255,255,0.9)', fontSize: 16, fontWeight: 500 }}>
                  Client Satisfaction
                </Text>
              </div>
            </Col>
          </Row>
        </div>
      </section>

      {/* Enhanced Features Section */}
      <section id="features" style={{ padding: '120px 40px', background: 'linear-gradient(180deg, #f5f7fa 0%, #fff 100%)' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 80 }}>
            <Badge count="New" style={{ background: '#5B3721', padding: "13px 10px", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Title className={PrimaryFont.className} level={2} style={{ fontSize: 48, marginBottom: 16 }}>
                Why Choose Asian Massage?
              </Title>
            </Badge>
            <Paragraph style={{ fontSize: 20, color: '#666', maxWidth: 650, margin: '16px auto 0', lineHeight: 1.6 }}>
              We make it easy to find the right therapist and get the support you need,
              with features designed for your convenience and peace of mind.
            </Paragraph>
          </div>

          <Row gutter={[40, 40]}>
            {features.map((feature, index) => (
              <Col xs={24} md={8} key={index}>
                <Badge.Ribbon text={feature.badge} color="#5B3721">
                  <Card
                    style={{
                      height: '100%',
                      borderRadius: 20,
                      border: '1px solid #e8ebf0',
                      boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
                      transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                      overflow: 'hidden',
                      position: 'relative',
                      // padding: 35, textAlign: 'center'
                      textAlign: "center",
                      padding: "25px 0"
                    }}
                    hoverable
                  >
                    <div style={{
                      width: 80,
                      height: 80,
                      borderRadius: '50%',
                      background: 'linear-gradient(135deg, #f5f7fa 0%, #e8ebf0 100%)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto 24px',
                      transition: 'transform 0.3s ease'
                    }}>
                      {feature.icon}
                    </div>
                    <Title level={4} style={{ marginBottom: 16, fontSize: 22 }}>
                      {feature.title}
                    </Title>
                    <Paragraph style={{ color: '#666', margin: 0, fontSize: 15, lineHeight: 1.7 }}>
                      {feature.description}
                    </Paragraph>
                  </Card>
                </Badge.Ribbon>
              </Col>
            ))}
          </Row>
        </div>
      </section>

      {/* Enhanced How It Works Section */}
      <section id="how-it-works" style={{ padding: '120px 40px', background: '#fff', position: 'relative' }}>
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '100%',
          background: 'radial-gradient(circle at 30% 50%, rgba(91, 55, 33, 0.03) 0%, transparent 50%)',
          pointerEvents: 'none'
        }} />

        <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative' }}>
          <div style={{ textAlign: 'center', marginBottom: 80 }}>
            <Title className={PrimaryFont.className} level={2} style={{ fontSize: 48, marginBottom: 16 }}>
              How It Works
            </Title>
            <Paragraph style={{ fontSize: 20, color: '#666', lineHeight: 1.6 }}>
              Get started in three simple steps
            </Paragraph>
          </div>

          <Row gutter={[64, 64]} align="middle">
            {[
              { num: 1, title: 'Create Your Account', desc: 'Sign up in minutes with our simple, secure registration process. Choose your account type.' },
              { num: 2, title: 'Find Your Therapist', desc: 'Browse verified professionals, read reviews, and find the perfect match for your needs.' },
              { num: 3, title: 'Book Your Session', desc: 'Schedule at your convenience and start your journey to better mental health today.' }
            ].map((step, index) => (
              <Col xs={24} md={8} key={index}>
                <div style={{ textAlign: 'center', position: 'relative' }}>
                  {index < 2 && (
                    <div style={{
                      position: 'absolute',
                      top: 40,
                      left: '60%',
                      right: '-40%',
                      height: 3,
                      background: 'linear-gradient(90deg, #5B3721 0%, rgba(91, 55, 33, 0.2) 100%)',
                      display: screen.md ? 'block' : 'none'
                    }} />
                  )}
                  <div style={{
                    width: 100,
                    height: 100,
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #5B3721 0%, #8B5A3C 100%)',
                    color: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 40,
                    fontWeight: 'bold',
                    margin: '0 auto 28px',
                    boxShadow: '0 8px 24px rgba(91, 55, 33, 0.3)',
                    position: 'relative',
                    zIndex: 1
                  }}>
                    {step.num}
                  </div>
                  <Title level={4} style={{ fontSize: 24, marginBottom: 12 }}>{step.title}</Title>
                  <Paragraph style={{ color: '#666', fontSize: 16, lineHeight: 1.7, maxWidth: 280, margin: '0 auto' }}>
                    {step.desc}
                  </Paragraph>
                </div>
              </Col>
            ))}
          </Row>
        </div>
      </section>

      {/* New Testimonials Section */}
      <section id="testimonials" style={{ padding: '120px 40px', background: 'linear-gradient(180deg, #f5f7fa 0%, #e8ebf0 100%)' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 80 }}>
            <Title className={PrimaryFont.className} level={2} style={{ fontSize: 48, marginBottom: 16 }}>
              What Our Users Say
            </Title>
            <Paragraph style={{ fontSize: 20, color: '#666' }}>
              Real stories from real people
            </Paragraph>
          </div>

          <Row gutter={[32, 32]}>
            {testimonials.map((testimonial, index) => (
              <Col xs={24} md={8} key={index}>
                <Card
                  style={{
                    height: '100%',
                    borderRadius: 16,
                    border: 'none',
                    boxShadow: '0 4px 16px rgba(0,0,0,0.06)',
                    padding: 32
                  }}
                >
                  <div style={{ marginBottom: 16 }}>
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <StarFilled key={i} style={{ color: '#ffd700', fontSize: 18, marginRight: 4 }} />
                    ))}
                  </div>
                  <Paragraph style={{ fontSize: 16, color: '#666', marginBottom: 24, fontStyle: 'italic', lineHeight: 1.7 }}>
                    {testimonial.text}
                  </Paragraph>
                  <div>
                    <Text strong style={{ fontSize: 16, display: 'block' }}>{testimonial.name}</Text>
                    <Text style={{ color: '#999', fontSize: 14 }}>{testimonial.role}</Text>
                  </div>
                </Card>
              </Col>
            ))}
          </Row>
        </div>
      </section>

      {/* Enhanced Benefits Section */}
      <section id="benefits" style={{ padding: '120px 40px', background: '#fff' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <Row gutter={[80, 48]} align="middle">
            <Col xs={24} md={12}>
              <Title className={PrimaryFont.className} level={2} style={{ fontSize: 48, marginBottom: 24, lineHeight: 1.2 }}>
                Everything You Need for Better Mental Health
              </Title>
              <Paragraph style={{ fontSize: 18, color: '#666', marginBottom: 40, lineHeight: 1.7 }}>
                Our platform provides comprehensive support for your wellbeing journey,
                with features designed to make therapy accessible and effective.
              </Paragraph>

              <Space orientation="vertical" size={16} style={{ width: '100%' }}>
                {benefits.map((benefit, index) => (
                  <div key={index} style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 16,
                    padding: '12px 0'
                  }}>
                    <div style={{
                      minWidth: 32,
                      height: 32,
                      borderRadius: '50%',
                      background: 'linear-gradient(135deg, #5B3721 0%, #8B5A3C 100%)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <CheckCircleOutlined style={{ fontSize: 18, color: '#fff' }} />
                    </div>
                    <Text style={{ fontSize: 17, fontWeight: 500 }}>{benefit}</Text>
                  </div>
                ))}
              </Space>
            </Col>
            <Col xs={24} md={12}>
              <Card
                style={{
                  borderRadius: 24,
                  background: 'linear-gradient(135deg, #5B3721 0%, #8B5A3C 100%)',
                  border: 'none',
                  color: '#fff',
                  boxShadow: '0 16px 48px rgba(91, 55, 33, 0.3)',
                  position: 'relative',
                  overflow: 'hidden',
                  padding: 56, zIndex: 1
                }}
              >
                <div style={{
                  position: 'absolute',
                  top: -50,
                  right: -50,
                  width: 200,
                  height: 200,
                  borderRadius: '50%',
                  background: 'rgba(255,255,255,0.1)',
                  filter: 'blur(40px)'
                }} />

                <ThunderboltOutlined style={{ fontSize: 48, color: '#ffd700', marginBottom: 24 }} />
                <Title level={3} style={{ color: '#fff', marginBottom: 24, fontSize: 32 }}>
                  Ready to Get Started?
                </Title>
                <Paragraph style={{ fontSize: 17, color: 'rgba(255,255,255,0.95)', marginBottom: 36, lineHeight: 1.7 }}>
                  Join thousands of people who have found support and guidance through our platform.
                  Your journey to better mental health starts here.
                </Paragraph>
                <Button
                  size="large"
                  href="/auth/register/client"
                  icon={<ArrowRightOutlined />}
                  style={{
                    height: 60,
                    fontSize: 18,
                    fontWeight: 600,
                    background: '#fff',
                    color: '#5B3721',
                    border: 'none',
                    borderRadius: 12,
                    width: '100%',
                    boxShadow: '0 8px 24px rgba(0,0,0,0.2)'
                  }}
                >
                  Get Started Today
                </Button>
              </Card>
            </Col>
          </Row>
        </div>
      </section>

      {/* Enhanced Footer */}
      <footer style={{
        background: 'linear-gradient(180deg, #1a1a1a 0%, #0a0a0a 100%)',
        color: '#fff',
        padding: '80px 40px 40px',
      }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <Row gutter={[48, 48]}>
            <Col xs={24} md={8}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
                <div style={{
                  width: 250,
                  height: 90,
                  display: 'flex',
                  alignItems: 'start',
                  justifyContent: 'start'
                }}>
                  {/* <HeartOutlined style={{ fontSize: 24, color: '#fff' }} /> */}
                  <Image src={"/logo.png"} alt="" height={100} width={190} />
                </div>

              </div>
              <Paragraph style={{ color: 'rgba(255,255,255,0.7)', fontSize: 15, lineHeight: 1.7 }}>
                Connecting you with professional therapists for a healthier, happier life.
                Your wellbeing is our priority.
              </Paragraph>
            </Col>
            <Col xs={24} sm={8}>
              <Title level={5} style={{ color: '#fff', marginBottom: 20, fontSize: 16 }}>
                Quick Links
              </Title>
              <Space orientation="vertical" size={12}>
                {['About Us', 'Find Therapists', 'How It Works', 'Contact'].map((link, i) => (
                  <Button key={i} type="link" style={{ color: 'rgba(255,255,255,0.7)', padding: 0, height: 'auto', fontSize: 15 }}>
                    {link}
                  </Button>
                ))}
              </Space>
            </Col>
            <Col xs={24} sm={8}>
              <Title level={5} style={{ color: '#fff', marginBottom: 20, fontSize: 16 }}>
                Support
              </Title>
              <Space orientation="vertical" size={12}>
                {['Help Center', 'Privacy Policy', 'Terms of Service', 'FAQ'].map((link, i) => (
                  <Button key={i} type="link" style={{ color: 'rgba(255,255,255,0.7)', padding: 0, height: 'auto', fontSize: 15 }}>
                    {link}
                  </Button>
                ))}
              </Space>
            </Col>
          </Row>
          <div style={{
            borderTop: '1px solid rgba(255,255,255,0.1)',
            marginTop: 60,
            paddingTop: 32,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 16
          }}>
            <Text style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14 }}>
              © 2026 Asian Massage. All rights reserved.
            </Text>
            <Space size="middle">
              <Text style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14 }}>Made with</Text>
              <Image src={"/logo.png"} alt="" height={28} width={45} />
              <Text style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14 }}>for better mental health</Text>
            </Space>
          </div>
        </div>
      </footer>
    </div>
  )
}