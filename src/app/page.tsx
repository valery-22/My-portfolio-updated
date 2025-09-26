"use client"

import { useState, useEffect } from "react"
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import {
  Github,
  ExternalLink,
  Download,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Menu,
  X,
  Code,
  Database,
  Smartphone,
  Globe,
  Server,
  Brain,
  ArrowRight,
  Star,
  Calendar,
  Award,
  Users,
  Zap,
  CheckCircle,
  Briefcase,
  GraduationCap,
  Heart,
  Lightbulb,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import AvailabilityBadge from "@/components/availability-badge"

// Enhanced Loading Screen Component
const LoadingScreen = () => {
  const [progress, setProgress] = useState(0)
  const [loadingText, setLoadingText] = useState("Initializing...")

  useEffect(() => {
    const texts = ["Initializing...", "Loading portfolio...", "Preparing experience...", "Almost ready..."]
    let textIndex = 0

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval)
          return 100
        }
        return prev + 2
      })
    }, 30)

    const textInterval = setInterval(() => {
      if (textIndex < texts.length - 1) {
        textIndex++
        setLoadingText(texts[textIndex])
      }
    }, 600)

    return () => {
      clearInterval(progressInterval)
      clearInterval(textInterval)
    }
  }, [])

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-white flex items-center justify-center z-50"
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
    >
      <div className="text-center space-y-8 max-w-md mx-auto px-6">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="space-y-4"
        >
          <div className="w-20 h-20 mx-auto relative" aria-hidden="true">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
              className="w-full h-full border-4 border-gray-200 border-t-indigo-600 rounded-full"
            />
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
              className="absolute inset-2 bg-indigo-50 rounded-full flex items-center justify-center"
            >
              <Code className="w-6 h-6 text-indigo-600" aria-hidden="true" />
            </motion.div>
          </div>

          <motion.h2
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-2xl font-bold text-gray-900"
          >
            👩‍💻 Valery Hoyos 
          </motion.h2>

          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-gray-600"
            aria-live="polite"
          >
            {loadingText}
          </motion.p>
        </motion.div>

        <div className="space-y-3">
          <div
            className="w-full bg-gray-200 rounded-full h-2 overflow-hidden"
            role="progressbar"
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <motion.div
              className="h-full bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.1 }}
            />
          </div>
          <p className="text-sm text-gray-500" aria-live="polite">
            {progress}%
          </p>
        </div>
      </div>
    </motion.div>
  )
}

// Project Card Component
interface ProjectTechnology {
  name: string
}

interface Project {
  title: string
  category: string
  year: string
  image: string
  description: string
  features: string[]
  technologies: ProjectTechnology[]
  icon: React.ReactNode
  github: string
  demo: string
  teamSize: number
  rating: number
  impact: string
}

const ProjectCardComponent = ({ project, index }: { project: Project; index: number }) => {
  const [isHovered, setIsHovered] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group"
    >
      <Card className="h-full overflow-hidden border border-gray-200 bg-white shadow-sm hover:shadow-xl transition-all duration-500 hover:border-indigo-200">
        {/* Project Image */}
        <div className="relative h-64 overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
          <Image
            src={project.image || "/placeholder.svg"}
            alt={`Screenshot of ${project.title}`}
            fill
            className={`object-cover transition-all duration-700 group-hover:scale-105 ${
              imageLoaded ? "opacity-100" : "opacity-0"
            }`}
            onLoad={() => setImageLoaded(true)}
            sizes="(max-width: 900x) 100vw, (max-width: 1200px) 50vw, 33vw"
            quality={100}
            priority={index < 2}
          />
          {!imageLoaded && <div className="absolute inset-0 bg-gray-200 animate-pulse" aria-hidden="true" />}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />

          {/* Floating Action Buttons */}
          <div className="absolute top-4 right-4 flex gap-2">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: isHovered ? 1 : 0, scale: isHovered ? 1 : 0.8 }}
              transition={{ duration: 0.2 }}
            >
              <Button
                variant="secondary"
                size="icon"
                asChild
                className="bg-white/90 hover:bg-white shadow-lg backdrop-blur-sm"
              >
                <Link href={project.github} target="_blank" rel="noopener noreferrer">
                  <Github className="w-4 h-4" />
                </Link>
              </Button>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: isHovered ? 1 : 0, scale: isHovered ? 1 : 0.8 }}
              transition={{ duration: 0.2, delay: 0.1 }}
            >
              <Button
                variant="secondary"
                size="icon"
                asChild
                className="bg-white/90 hover:bg-white shadow-lg backdrop-blur-sm"
              >
                <Link href={project.demo} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="w-4 h-4" />
                </Link>
              </Button>
            </motion.div>
          </div>

          {/* Category Badge */}
          <div className="absolute bottom-4 left-4">
            <Badge className="bg-white/90 text-gray-900 hover:bg-white shadow-sm">{project.category}</Badge>
          </div>
        </div>

        <CardHeader className="pb-4">
          <div className="flex items-start justify-between">
            <div className="space-y-2">
              <CardTitle className="text-xl font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">
                {project.title}
              </CardTitle>
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <div className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  <span>{project.year}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Users className="w-3 h-3" />
                  <span>{project.teamSize} developers</span>
                </div>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3 h-3 ${
                        i < Math.floor(project.rating) ? "text-yellow-400 fill-current" : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
            <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600 group-hover:bg-indigo-100 transition-colors">
              {project.icon}
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          <p className="text-gray-600 leading-relaxed">{project.description}</p>

          {/* Key Features */}
          <section>
            <h4 className="font-semibold mb-3 flex items-center gap-2 text-gray-900">
              <Zap className="w-4 h-4 text-yellow-500" />
              Key Features
            </h4>
            <ul className="space-y-1">
              {project.features.slice(0, 3).map((feature: string, idx: number) => (
                <li key={idx} className="text-sm text-gray-600 flex items-center gap-2">
                  <CheckCircle className="w-3 h-3 text-green-500 flex-shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>
          </section>

          {/* Tech Stack */}
          <section>
            <h4 className="font-semibold mb-3 flex items-center gap-2 text-gray-900">
              <Code className="w-4 h-4 text-indigo-600" />
              Tech Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.technologies.slice(0, 4).map((tech: ProjectTechnology, techIndex: number) => (
                <Badge
                  key={techIndex}
                  variant="outline"
                  className="text-xs border-gray-200 text-gray-700 hover:border-indigo-300 hover:text-indigo-700 transition-colors"
                >
                  {tech.name}
                </Badge>
              ))}
              {project.technologies.length > 4 && (
                <Badge variant="outline" className="text-xs border-gray-200 text-gray-500">
                  +{project.technologies.length - 4} more
                </Badge>
              )}
            </div>
          </section>

          {/* Impact Metrics */}
          <footer className="pt-4 border-t border-gray-100">
            <div className="flex items-center justify-between">
              <div className="text-sm text-gray-500">
                Impact: <span className="font-medium text-gray-900">{project.impact}</span>
              </div>
              <Button variant="ghost" size="sm" className="text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50">
                View Details
                <ArrowRight className="w-3 h-3 ml-1" />
              </Button>
            </div>
          </footer>
        </CardContent>
      </Card>
    </motion.article>
  )
}

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("home")
  const [isLoading, setIsLoading] = useState(true)
  const { scrollYProgress } = useScroll()
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1])

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 3000)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "projects", "resume", "contact"]
      const scrollPosition = window.scrollY + 100

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const offsetTop = element.offsetTop
          const offsetHeight = element.offsetHeight

          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && isMenuOpen) {
        setIsMenuOpen(false)
      }
    }

    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [isMenuOpen])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      window.history.pushState({}, "", `#${sectionId}`)
    }
    setIsMenuOpen(false)
  }

  const projects = [
    {
      title: "E-Commerce Platform",
      category: "Full-Stack",
      year: "2024",
      image: "/e-commerce.png",
      description:
        "A comprehensive e-commerce solution with real-time inventory management, advanced analytics, and AI-powered recommendations serving 100K+ active users.",
      features: [
        "Real-time inventory tracking across multiple warehouses",
        "AI-powered product recommendations increasing sales by 35%",
        "Advanced analytics dashboard with custom reporting",
      ],
      technologies: [
        { name: "Next.js" },
        { name: "TypeScript" },
        { name: "PostgreSQL" },
        { name: "Redis" },
        { name: "AWS" },
      ],
      icon: <Globe className="w-5 h-5" />,
      github: "https://github.com/valery-22/E-Commerce-Platform",
      demo: "https://ecommerce-demo.valery.dev",
      teamSize: 4,
      rating: 4.9,
      impact: "100K+ users, $2M+ revenue",
    },
    {
      title: "AI Task Manager",
      category: "AI/ML",
      year: "2024",
      image: "/Task-app.png",
      description:
        "An intelligent productivity suite using machine learning to optimize task scheduling, predict completion times, and boost team productivity by 40%.",
      features: [
        "Smart task prioritization using ML algorithms",
        "Completion time prediction with 85% accuracy",
        "Natural language processing for task creation",
      ],
      technologies: [
        { name: "React" },
        { name: "Python" },
        { name: "TensorFlow" },
        { name: "MongoDB" },
        { name: "OpenAI API" },
      ],
      icon: <Brain className="w-5 h-5" />,
      github: "https://github.com/valery-22/AI-Task-Manager",
      demo: "https://tasks.valery.dev",
      teamSize: 3,
      rating: 4.8,
      impact: "50+ teams, 40% productivity boost",
    },
    {
      title: "ChatterMind",
      category: "WebRTC",
      year: "2023",
      image: "/chattermind.png",
      description:
        "Chattermind is a full-stack chat application that integrates powerful AI capabilities to understand and analyze user sentiment in real-time",
      features: [
        "Built with Node.js, FastAPI, React, and Docker",
        "Real-time collaborative document editing",
        "End-to-end encryption for all communications",
      ],
      technologies: [
        { name: "Node.js" },
        { name: "WebRTC" },
        { name: "React" },
        { name: "MongoDB" },
        { name: "Kubernetes" },
      ],
      icon: <Server className="w-5 h-5" />,
      github: "https://github.com/valery-22/chatter-mind",
      demo: "",
      teamSize: 5,
      rating: 4.7,
      impact: "200+ companies, 99.9% uptime",
    },
    {
      title: "Fitness Ecosystem",
      category: "Mobile",
      year: "2023",
      image: "/fitness-app.png",
      description:
        "A comprehensive fitness platform with AI workout generation, nutrition tracking, and social features that helped 100K+ users achieve their fitness goals.",
      features: [
        "AI-powered personalized workout plan generation",
        "Nutrition tracking with barcode scanning",
        "Wearable device integration (Apple Watch, Fitbit)",
      ],
      technologies: [
        { name: "React Native" },
        { name: "Firebase" },
        { name: "Redux Toolkit" },
        { name: "Stripe" },
        { name: "HealthKit" },
      ],
      icon: <Smartphone className="w-5 h-5" />,
      github: "https://github.com/valery-22/Fitness-Ecosystem",
      demo: "https://apps.apple.com/fitness-tracker",
      teamSize: 6,
      rating: 4.6,
      impact: "100K+ users, 4.8★ rating",
    },
    {
      title: "API Gateway",
      category: "DevOps",
      year: "2023",
      image: "/api-gateway.png",
      description:
        "A high-performance API gateway with advanced routing, authentication, and monitoring capabilities serving 1M+ requests per day across 20+ microservices.",
      features: [
        "Dynamic service discovery with health checks",
        "Rate limiting and request throttling",
        "Real-time monitoring and alerting",
      ],
      technologies: [
        { name: "Go" },
        { name: "Docker" },
        { name: "Kubernetes" },
        { name: "Redis" },
        { name: "Prometheus" },
      ],
      icon: <Database className="w-5 h-5" />,
      github: "https://github.com/valery-22/API-Gateway",
      demo: "https://api.valery.dev/docs",
      teamSize: 2,
      rating: 4.9,
      impact: "1M+ daily requests, 99.99% uptime",
    }
  ]

  return (
    <>
      <AnimatePresence>{isLoading && <LoadingScreen />}</AnimatePresence>

      <div className="min-h-screen bg-white">
        {/* Progress Bar */}
        <motion.div
          className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 to-purple-600 z-50 origin-left"
          style={{ scaleX }}
        />

        {/* Navigation */}
        <motion.nav
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          className="fixed top-0 w-full bg-white/80 backdrop-blur-md border-b border-gray-200 z-40"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <motion.div whileHover={{ scale: 1.05 }} className="font-bold text-xl text-gray-900">
                <Link href="/">👩‍💻 Valery Hoyos</Link>
              </motion.div>

              {/* Desktop Navigation */}
              <div className="hidden md:flex space-x-8">
                {["home", "about", "projects", "resume", "contact"].map((section) => (
                  <motion.button
                    key={section}
                    onClick={() => scrollToSection(section)}
                    className={`capitalize transition-colors relative font-medium ${
                      activeSection === section ? "text-indigo-600" : "text-gray-600 hover:text-gray-900"
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {section}
                    {activeSection === section && (
                      <motion.div
                        layoutId="activeSection"
                        className="absolute -bottom-1 left-0 right-0 h-0.5 bg-indigo-600"
                      />
                    )}
                  </motion.button>
                ))}
              </div>

              {/* Mobile Navigation Toggle */}
              <motion.button
                className="md:hidden p-2 rounded-md hover:bg-gray-100 transition-colors"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                whileTap={{ scale: 0.95 }}
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </motion.button>
            </div>

            {/* Mobile Navigation Menu */}
            <AnimatePresence>
              {isMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="md:hidden py-4 space-y-2"
                >
                  {["home", "about", "projects", "resume", "contact"].map((section) => (
                    <motion.button
                      key={section}
                      onClick={() => scrollToSection(section)}
                      className="block w-full text-left px-4 py-2 capitalize text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-md transition-colors"
                      whileHover={{ x: 10 }}
                    >
                      {section}
                    </motion.button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.nav>

        {/* Main Content */}
        <main>
          {/* Hero Section */}
          <section id="home" className="pt-16 min-h-screen flex items-center relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8 }}
                  className="space-y-8"
                >
                  <header className="space-y-6">
                    <AvailabilityBadge />
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                      className="text-lg text-indigo-600 font-medium"
                    >
                      Hello, I&apos;m
                    </motion.div>
                    

                    <motion.h1
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                      className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900"
                    >
                      Valery Hoyos
                    </motion.h1>

                    <motion.p
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 }}
                      className="text-xl text-gray-600 font-medium"
                    >
                      Full-Stack Software Engineer
                    </motion.p>

                    <motion.p
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 }}
                      className="text-lg text-gray-600 max-w-2xl leading-relaxed"
                    >
                      Detail-oriented and innovative Software Engineer with a passion for AI, automation, and front-end development. Strong foundation in web scraping, full-stack web apps, and clean UI design. Experienced in building and deploying personal and client-facing tools using modern frameworks. Eager to contribute to cutting-edge software solutions and grow as a developer through impactful projects.


                    </motion.p>
                  </header>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="flex flex-wrap gap-4"
                  >
                    <Button
                      onClick={() => scrollToSection("projects")}
                      size="lg"
                      className="bg-indigo-600 hover:bg-indigo-700 text-white"
                    >
                      View My Work
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => scrollToSection("contact")}
                      size="lg"
                      className="border-gray-300 text-gray-700 hover:bg-gray-50"
                    >
                      Get In Touch
                    </Button>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 }}
                    className="flex space-x-6"
                  >
                    {[
                      { icon: Github, href: "https://github.com/valery-22", label: "GitHub" },
                      { icon: Linkedin, href: "https://www.linkedin.com/in/valery-hoyos-b29492324/", label: "LinkedIn" },
                      { icon: Mail, href: "valery.hoyos.dev@gmail.com", label: "Email" },
                    ].map(({ icon: Icon, href, label }) => (
                      <motion.div key={label} whileHover={{ scale: 1.1, y: -2 }} whileTap={{ scale: 0.95 }}>
                        <Link
                          href={href}
                          className="p-3 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors duration-300 text-gray-600 hover:text-gray-900"
                          aria-label={label}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Icon className="w-5 h-5" />
                        </Link>
                      </motion.div>
                    ))}
                  </motion.div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="relative"
                >
                  <div className="aspect-square max-w-md mx-auto relative">
                    <motion.div
                      animate={{ rotate: [0, 360] }}
                      transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                      className="absolute inset-0 bg-gradient-to-r from-indigo-100 via-purple-50 to-indigo-100 rounded-full blur-3xl opacity-70"
                    />
                    <motion.div whileHover={{ scale: 1.05 }} transition={{ duration: 0.3 }} className="relative z-10">
                      <Image
                        src="/valery-headshot.jpg"
                        alt="Professional headshot of Valery Hoyos"
                        width={400}
                        height={400}
                        className="rounded-full border-4 border-white shadow-2xl"
                        priority
                      />
                    </motion.div>

                    {/* Floating Elements */}
                    {[
                      { icon: Code, position: "top-4 right-4", delay: 0, color: "text-indigo-600" },
                      { icon: Database, position: "bottom-4 left-4", delay: 0.5, color: "text-purple-600" },
                      { icon: Globe, position: "top-1/2 -right-4", delay: 1, color: "text-blue-600" },
                      { icon: Server, position: "top-1/2 -left-4", delay: 1.5, color: "text-green-600" },
                    ].map(({ icon: Icon, position, delay, color }) => (
                      <motion.div
                        key={position}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: delay + 1, duration: 0.5 }}
                        className={`absolute ${position} p-3 bg-white shadow-lg rounded-full border border-gray-200`}
                      >
                        <motion.div
                          animate={{ y: [-5, 5, -5] }}
                          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, delay }}
                        >
                          <Icon className={`w-5 h-5 ${color}`} />
                        </motion.div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </div>

              {/* Scroll Indicator */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2 }}
                className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
              >
                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                  className="flex flex-col items-center gap-2 text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
                  onClick={() => scrollToSection("about")}
                >
                  <span className="text-xs font-medium">Scroll to explore</span>
                  <div className="w-5 h-8 border-2 border-gray-300 rounded-full flex justify-center">
                    <motion.div
                      animate={{ y: [0, 12, 0] }}
                      transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                      className="w-1 h-3 bg-gray-400 rounded-full mt-1"
                    />
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </section>

          {/* About Section */}
          <section id="about" className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <motion.header
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-16"
              >
                <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-gray-900">About Me</h2>
                <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                  I&apos;m a software engineer with a passion for creating user-focused applications that make a difference. With hands-on experience in full-stack development, I specialize in modern technologies like React, Next.js, Node.js, and Python.
                </p>
              </motion.header>

              <div className="grid lg:grid-cols-2 gap-12 mb-16">
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="space-y-6"
                >
                  <Card className="p-6 bg-white border border-gray-200 shadow-sm">
                    <h3 className="text-xl font-semibold mb-4 flex items-center gap-2 text-gray-900">
                      <Lightbulb className="w-5 h-5 text-yellow-500" />
                      My Journey
                    </h3>
                    <p className="text-gray-600 leading-relaxed mb-4">
                      I started coding out of curiosity, building small tools and gradually evolving into full-stack development. Along the way, I&apos;ve worked on real-world projects, contributed to open-source, and explored AI and automation. 
                    </p>
                    <p className="text-gray-600 leading-relaxed">
                        I&apos;m driven by continuous learning, clean code, and building software that truly helps people.
                    </p>
                  </Card>

                  <Card className="p-6 bg-white border border-gray-200 shadow-sm">
                    <h3 className="text-xl font-semibold mb-4 flex items-center gap-2 text-gray-900">
                      <Heart className="w-5 h-5 text-red-500" />
                      Core Values
                    </h3>
                    <ul className="space-y-2">
                      {[
                        "Quality over quantity in code and solutions",
                        "Continuous learning and adaptation",
                        "Collaboration and knowledge sharing",
                        "User-centric design and development",
                        "Sustainable and scalable architecture",
                      ].map((value, index) => (
                        <motion.li
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          viewport={{ once: true }}
                          className="flex items-center gap-2 text-gray-600"
                        >
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          {value}
                        </motion.li>
                      ))}
                    </ul>
                  </Card>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="space-y-6"
                >
                  <Card className="p-6 bg-white border border-gray-200 shadow-sm">
                    <h3 className="text-xl font-semibold mb-6 flex items-center gap-2 text-gray-900">
                      <Zap className="w-5 h-5 text-yellow-500" />
                      Technical Expertise
                    </h3>
                    <div className="space-y-6">
                      {[
                        {
                          category: "Frontend",
                          skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
                        },
                        {
                          category: "Backend",
                          skills: ["Node.js", "Python", "Go", "PostgreSQL", "Redis"],
                        },
                        {
                          category: "Cloud & DevOps",
                          skills: ["AWS", "Docker", "Kubernetes", "CI/CD", "Terraform"],
                        },
                        {
                          category: "AI & Data",
                          skills: ["TensorFlow", "PyTorch", "OpenAI API", "Machine Learning", "Data Analysis"],
                        },
                      ].map((group, index) => (
                        <motion.div
                          key={group.category}
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                          viewport={{ once: true }}
                          className="space-y-3"
                        >
                          <h4 className="font-medium text-gray-900 text-sm uppercase tracking-wide">
                            {group.category}
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {group.skills.map((skill, skillIndex) => (
                              <motion.span
                                key={skill}
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ delay: index * 0.1 + skillIndex * 0.05 }}
                                viewport={{ once: true }}
                                whileHover={{ scale: 1.05 }}
                                className="px-3 py-1.5 bg-gray-50 hover:bg-indigo-50 text-gray-700 hover:text-indigo-700 text-sm rounded-full border border-gray-200 hover:border-indigo-200 transition-all duration-200 cursor-default"
                              >
                                {skill}
                              </motion.span>
                            ))}
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </Card>

                  <div className="grid grid-cols-2 gap-4">
                    <Card className="p-4 text-center bg-white border border-gray-200 shadow-sm">
                      <div className="text-2xl font-bold text-indigo-600">50+</div>
                      <div className="text-sm text-gray-600">Projects Completed</div>
                    </Card>
                    <Card className="p-4 text-center bg-white border border-gray-200 shadow-sm">
                      <div className="text-2xl font-bold text-purple-600">2+</div>
                      <div className="text-sm text-gray-600">Years Experience</div>
                    </Card>
                    <Card className="p-4 text-center bg-white border border-gray-200 shadow-sm">
                      <div className="text-2xl font-bold text-green-600">100+</div>
                      <div className="text-sm text-gray-600">Users Impacted</div>
                    </Card>
                    <Card className="p-4 text-center bg-white border border-gray-200 shadow-sm">
                      <div className="text-2xl font-bold text-orange-600">15+</div>
                      <div className="text-sm text-gray-600">Technologies</div>
                    </Card>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* Projects Section */}
          <section id="projects" className="py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <motion.header
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-16"
              >
                <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-gray-900">Featured Projects</h2>
                <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                  A curated selection of my most impactful work, showcasing various technologies and innovative
                  solutions to complex challenges.
                </p>
              </motion.header>

              <div className="grid lg:grid-cols-2 gap-8">
                {projects.map((project, index) => (
                  <ProjectCardComponent key={project.title} project={project} index={index} />
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mt-12"
              >
                <Button variant="outline" size="lg" className="border-gray-300 text-gray-700 hover:bg-gray-50" asChild>
                  <Link href="https://github.com/valery-22" target="_blank" rel="noopener noreferrer">
                    <Github className="w-4 h-4 mr-2" />
                    View All Projects on GitHub
                  </Link>
                </Button>
              </motion.div>
            </div>
          </section>

          {/* Resume Section */}
          <section id="resume" className="py-20 bg-gray-50">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <motion.header
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-16"
              >
                <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-gray-900">Professional Experience</h2>
                <p className="text-lg text-gray-600">My career journey and key achievements in software engineering.</p>
              </motion.header>

              <div className="grid lg:grid-cols-3 gap-8 mb-12">
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="lg:col-span-2 space-y-6"
                >
                  <Card className="p-6 bg-white border border-gray-200 shadow-sm">
                    <h3 className="text-xl font-semibold mb-6 flex items-center gap-2 text-gray-900">
                      <Briefcase className="w-5 h-5 text-indigo-600" />
                      Work Experience
                    </h3>
                    <div className="space-y-6">
                      {[
                        {
                          title: "Software Engineer",
                          company: "Freelance ",
                          period: "2023 - Present",
                          description:
                            "Built full-stack applications using React and Node.js for small business clients.",
                          achievements: [
                            "Designed responsive UIs and integrated MongoDB-based APIs.",
                            "Managed GitHub repos, implemented CI with Git, and maintained documentation.",
                            "Delivered projects under tight deadlines while working with remote teams.",
                          ],
                        },
                        {
                          title: "Full-Stack Developer",
                          company: "MindWell Mental Health NGO",
                          period: "2023 - 2023",
                          description:
                            "Built and maintained web applications using React and Node.js. Collaborated with design team to create intuitive user experiences.",
                          achievements: [
                            "Developed 3 major product features from scratch",
                            "Improved code coverage to 90%",
                            "Optimized database queries reducing load time by 50%",
                          ],
                        }
                      ].map((job, index) => (
                        <motion.article
                          key={index}
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                          viewport={{ once: true }}
                          className="relative pl-6 border-l-2 border-indigo-200"
                        >
                          <div className="absolute -left-2 top-0 w-4 h-4 bg-indigo-600 rounded-full" />
                          <div className="space-y-2">
                            <h4 className="font-semibold text-lg text-gray-900">{job.title}</h4>
                            <p className="text-indigo-600 font-medium">{job.company}</p>
                            <p className="text-sm text-gray-500">{job.period}</p>
                            <p className="text-gray-600">{job.description}</p>
                            <ul className="space-y-1">
                              {job.achievements.map((achievement, idx) => (
                                <li key={idx} className="text-sm text-gray-600 flex items-center gap-2">
                                  <CheckCircle className="w-3 h-3 text-green-500" />
                                  {achievement}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </motion.article>
                      ))}
                    </div>
                  </Card>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="space-y-6"
                >
                  <Card className="p-6 bg-white border border-gray-200 shadow-sm">
                    <h3 className="text-xl font-semibold mb-4 flex items-center gap-2 text-gray-900">
                      <GraduationCap className="w-5 h-5 text-purple-600" />
                      Education
                    </h3>
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-semibold text-gray-900">M.S. Computer Science</h4>
                        <p className="text-sm text-indigo-600">Politecnico Grancolombiano</p>
                        <p className="text-sm text-gray-500">2020 - 2024</p>
                        <p className="text-sm text-gray-600 mt-1">Specialization in AI/ML</p>
                      </div>
                      
                    </div>
                  </Card>

                  <Card className="p-6 bg-white border border-gray-200 shadow-sm">
                    <h3 className="text-xl font-semibold mb-4 flex items-center gap-2 text-gray-900">
                      <Award className="w-5 h-5 text-yellow-500" />
                      Certifications
                    </h3>
                    <ul className="space-y-2">
                      {[
                        "AWS Certified Solutions Architect",
                        "Google Cloud Professional Developer",
                        "Certified Kubernetes Administrator",
                        "MongoDB Certified Developer",
                      ].map((cert, index) => (
                        <motion.li
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          viewport={{ once: true }}
                          className="text-sm text-gray-600 flex items-center gap-2"
                        >
                          <CheckCircle className="w-3 h-3 text-green-500" />
                          {cert}
                        </motion.li>
                      ))}
                    </ul>
                  </Card>

                  <Card className="p-6 bg-white border border-gray-200 shadow-sm">
                    <h3 className="text-xl font-semibold mb-4 text-gray-900">Languages</h3>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-900">English</span>
                        <span className="text-sm text-gray-500">Fluent</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-900">Spanish</span>
                        <span className="text-sm text-gray-500">Native</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-900">French</span>
                        <span className="text-sm text-gray-500">Conversational</span>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <Button size="lg" className="bg-indigo-600 hover:bg-indigo-700 text-white" asChild>
                  <Link href="/resume.pdf/CV_Valery_Hoyos_Software_Engineer.pdf" download>
                    <Download className="w-4 h-4 mr-2" />
                    Download Full Resume (PDF)
                  </Link>
                </Button>
              </motion.div>
            </div>
          </section>

          {/* Contact Section */}
          <section id="contact" className="py-20">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <motion.header
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-16"
              >
                <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-gray-900">Let&apos;s Work Together</h2>
                <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                  I&apos;m always excited about new opportunities and interesting projects. Let&apos;s discuss how we can bring
                  your ideas to life.
                </p>
              </motion.header>

              <div className="grid lg:grid-cols-2 gap-12">
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="space-y-8"
                >
                  <Card className="p-6 bg-white border border-gray-200 shadow-sm">
                    <h3 className="text-xl font-semibold mb-6 flex items-center gap-2 text-gray-900">
                      <Mail className="w-5 h-5 text-indigo-600" />
                      Get In Touch
                    </h3>
                    <address className="space-y-4 not-italic">
                      {[
                        {
                          icon: Mail,
                          label: "Email",
                          value: "valery.hoyos.dev@gmail.com",
                          href: "mailto:valery.hoyos.dev@gmail.com",
                        },
                        {
                          icon: Phone,
                          label: "Phone",
                          value: "+57 (305) 335-7175",
                          href: "tel:+573053357175",
                        },
                        {
                          icon: MapPin,
                          label: "Location",
                          value: "Colombia, Remote",
                          href: "#",
                        },
                      ].map(({ icon: Icon, label, value, href }) => (
                        <motion.div
                          key={label}
                          whileHover={{ x: 5 }}
                          className="flex items-center gap-4 p-3 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                        >
                          <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
                            <Icon className="w-4 h-4" />
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">{label}</p>
                            <Link href={href} className="text-gray-600 hover:text-indigo-600 transition-colors">
                              {value}
                            </Link>
                          </div>
                        </motion.div>
                      ))}
                    </address>
                  </Card>

                  <Card className="p-6 bg-white border border-gray-200 shadow-sm">
                    <h3 className="text-xl font-semibold mb-6 text-gray-900">Connect With Me</h3>
                    <div className="flex space-x-4">
                      {[
                        { icon: Github, href: "https://github.com/valery-22", label: "GitHub" },
                        { icon: Linkedin, href: "https://www.linkedin.com/in/valery-hoyos-b29492324/", label: "LinkedIn" },
                      ].map(({ icon: Icon, href, label }) => (
                        <motion.div key={label} whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.95 }}>
                          <Button
                            variant="outline"
                            size="lg"
                            asChild
                            className="border-gray-300 text-gray-700 hover:bg-gray-50"
                          >
                            <Link href={href} target="_blank" rel="noopener noreferrer">
                              <Icon className="w-5 h-5 mr-2" />
                              {label}
                            </Link>
                          </Button>
                        </motion.div>
                      ))}
                    </div>
                  </Card>

                  <Card className="p-6 bg-indigo-50 border border-indigo-200 shadow-sm">
                    <h3 className="text-xl font-semibold mb-4 text-gray-900">Available For</h3>
                    <ul className="space-y-2">
                      {[
                        "Full-time opportunities",
                        "Freelance projects",
                        "Technical consulting",
                        "Code reviews & mentoring",
                        "Speaking engagements",
                      ].map((item, index) => (
                        <motion.li
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          viewport={{ once: true }}
                          className="flex items-center gap-2 text-gray-600"
                        >
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          {item}
                        </motion.li>
                      ))}
                    </ul>
                  </Card>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                >
                  <Card className="p-6 bg-white border border-gray-200 shadow-sm">
                    <CardHeader className="px-0 pt-0">
                      <CardTitle className="flex items-center gap-2 text-gray-900">
                        <Mail className="w-5 h-5 text-indigo-600" />
                        Send a Message
                      </CardTitle>
                      <CardDescription className="text-gray-600">
                        Fill out the form below and I&apos;ll get back to you within 24 hours.
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="px-0 pb-0">
                      <form className="space-y-6" noValidate>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="firstName" className="text-gray-900">
                              First Name *
                            </Label>
                            <Input
                              id="firstName"
                              name="firstName"
                              placeholder="John"
                              className="border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"
                              required
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="lastName" className="text-gray-900">
                              Last Name *
                            </Label>
                            <Input
                              id="lastName"
                              name="lastName"
                              placeholder="Doe"
                              className="border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"
                              required
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email" className="text-gray-900">
                            Email Address *
                          </Label>
                          <Input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="john@example.com"
                            className="border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="company" className="text-gray-900">
                            Company (Optional)
                          </Label>
                          <Input
                            id="company"
                            name="company"
                            placeholder="Your Company"
                            className="border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="subject" className="text-gray-900">
                            Subject *
                          </Label>
                          <Input
                            id="subject"
                            name="subject"
                            placeholder="Project Collaboration"
                            className="border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="message" className="text-gray-900">
                            Message *
                          </Label>
                          <Textarea
                            id="message"
                            name="message"
                            placeholder="Tell me about your project, timeline, and how I can help..."
                            rows={6}
                            className="border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"
                            required
                          />
                        </div>
                        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                          <Button
                            type="submit"
                            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white"
                            size="lg"
                          >
                            Send Message
                            <ArrowRight className="w-4 h-4 ml-2" />
                          </Button>
                        </motion.div>
                      </form>
                    </CardContent>
                  </Card>
                </motion.div>
              </div>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="border-t border-gray-200 py-12 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-8 mb-8">
              <div>
                <h3 className="font-bold text-lg mb-4 text-gray-900">Valery Hoyos</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Crafting exceptional digital experiences through innovative software solutions.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-4 text-gray-900">Quick Links</h4>
                <nav>
                  <ul className="space-y-2">
                    {["About", "Projects", "Resume", "Contact"].map((link) => (
                      <li key={link}>
                        <button
                          onClick={() => scrollToSection(link.toLowerCase())}
                          className="text-gray-600 hover:text-indigo-600 transition-colors text-sm"
                        >
                          {link}
                        </button>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>
              <div>
                <h4 className="font-semibold mb-4 text-gray-900">Connect</h4>
                <div className="flex space-x-3">
                  {[
                    { icon: Github, href: "https://github.com/valery-22", label: "GitHub" },
                    { icon: Linkedin, href: "https://www.linkedin.com/in/valery-hoyos-b29492324/", label: "LinkedIn" },
                    { icon: Mail, href: "valery.hoyos.dev@gmail.com", label: "Email" },
                  ].map(({ icon: Icon, href, label }, index) => (
                    <motion.div key={index} whileHover={{ scale: 1.1, y: -2 }} whileTap={{ scale: 0.95 }}>
                      <Link
                        href={href}
                        className="p-2 bg-gray-200 hover:bg-gray-300 rounded-lg transition-colors duration-300 text-gray-600 hover:text-gray-900"
                        aria-label={label}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Icon className="w-4 h-4" />
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
            <div className="border-t border-gray-200 pt-8 text-center">
              <p className="text-gray-600 text-sm">
                &copy; {new Date().getFullYear()} Valery Hoyos. All rights reserved. Built with Next.js and passion.
              </p>
            </div>
          </div>
        </footer>
      </div>
    </>
  )
}
