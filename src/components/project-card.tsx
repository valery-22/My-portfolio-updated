"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Github, ExternalLink, Star, Calendar, Users, Zap, CheckCircle, Code, ArrowRight } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

interface ProjectCardProps {
  project: {
    title: string
    category: string
    year: string
    image: string
    description: string
    features: string[]
    technologies: { name: string; version?: string }[]
    icon: React.ReactNode
    github: string
    demo: string
    teamSize: number
    rating: number
    impact: string
  }
  index: number
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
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
      <Card className="h-full overflow-hidden border border-gray-200 bg-white shadow-sm hover:shadow-2xl transition-all duration-500 hover:border-indigo-200 card-hover-lift group">
        {/* Project Image with optimization */}
        <div className="relative h-48 overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
          <Image
            src={project.image || "/placeholder.svg"}
            alt={`Screenshot of ${project.title} - ${project.description.substring(0, 100)}...`}
            fill
            className={`object-cover transition-all duration-700 group-hover:scale-105 ${
              imageLoaded ? "opacity-100" : "opacity-0"
            }`}
            onLoad={() => setImageLoaded(true)}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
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
                aria-label={`View ${project.title} source code on GitHub`}
              >
                <Link href={project.github} target="_blank" rel="noopener noreferrer">
                  <Github className="w-4 h-4" aria-hidden="true" />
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
                aria-label={`View ${project.title} live demo`}
              >
                <Link href={project.demo} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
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
                  <Calendar className="w-3 h-3" aria-hidden="true" />
                  <span>{project.year}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Users className="w-3 h-3" aria-hidden="true" />
                  <span>{project.teamSize} developers</span>
                </div>
                <div className="flex items-center gap-1" role="img" aria-label={`${project.rating} out of 5 stars`}>
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3 h-3 ${
                        i < Math.floor(project.rating) ? "text-yellow-400 fill-current" : "text-gray-300"
                      }`}
                      aria-hidden="true"
                    />
                  ))}
                </div>
              </div>
            </div>
            <div
              className="p-2 bg-indigo-50 rounded-lg text-indigo-600 group-hover:bg-indigo-100 transition-colors"
              aria-hidden="true"
            >
              {project.icon}
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          <p className="text-gray-600 leading-relaxed">{project.description}</p>

          {/* Key Features */}
          <section>
            <h4 className="font-semibold mb-3 flex items-center gap-2 text-gray-900">
              <Zap className="w-4 h-4 text-yellow-500" aria-hidden="true" />
              Key Features
            </h4>
            <ul className="space-y-1" role="list">
              {project.features.slice(0, 3).map((feature: string, idx: number) => (
                <li key={idx} className="text-sm text-gray-600 flex items-center gap-2">
                  <CheckCircle className="w-3 h-3 text-green-500 flex-shrink-0" aria-hidden="true" />
                  {feature}
                </li>
              ))}
            </ul>
          </section>

          {/* Tech Stack */}
          <section>
            <h4 className="font-semibold mb-3 flex items-center gap-2 text-gray-900">
              <Code className="w-4 h-4 text-indigo-600" aria-hidden="true" />
              Tech Stack
            </h4>
            <div className="flex flex-wrap gap-2" role="list">
              {project.technologies.slice(0, 4).map((tech: { name: string; version?: string }, techIndex: number) => (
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
              <Button
                variant="ghost"
                size="sm"
                className="text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50"
                aria-label={`View more details about ${project.title}`}
              >
                View Details
                <ArrowRight className="w-3 h-3 ml-1" aria-hidden="true" />
              </Button>
            </div>
          </footer>
        </CardContent>
      </Card>
    </motion.article>
  )
}
