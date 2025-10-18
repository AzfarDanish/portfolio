"use client"

import { useEffect, useRef } from "react"
import { motion, useAnimation, useInView } from "framer-motion"

const projects = [
  {
    title: "Personal Portfolio Website",
    description: "Next.js, Tailwind CSS, React",
    content: "A personal portfolio website showcasing my skills, projects, and experiences. Built with Next.js and Tailwind CSS for a modern, responsive design.", 
  },
  {
    title: "Hand Gesture Recognition System",
    description: "Python, OpenCV, TensorFlow",
    content: "A real-time hand gesture recognition system using computer vision and machine learning techniques to control applications.",
  },
  {
    title: "SketchUP House Model",
    description: "SketchUp, 3D Modeling",
    content: "A detailed 3D model of a house created using SketchUp, showcasing architectural design and interior layout.", 
  },
  {
    title: "Aquarium Controller System",
    description: "Arduino, Sensors, IoT",
    content: "An automated aquarium controller system using Arduino to monitor and control water parameters, lighting, and feeding schedules.",  
  },
  {
    title: "Portable Honey Collector System",
    description: "Arduino, Sensors, IoT",
    content: "A portable system designed to collect honey from beehives using Arduino and sensors for monitoring and control.",
  },
  {
    title: "IOT Automation Of Water Control For Aquariums, Fish Ponds, Aquaculture & Agro-Industries Projects",
    description: "Arduino, IoT, Sensors",
    content: "An IoT-based automation system for water control in aquariums, fish ponds, and agro-industries, utilizing Arduino and various sensors for real-time monitoring and control.",
  },
  {
    title: "Robotic Arm",
    description: "Arduino, Robotics, Control Systems",
    content: "A robotic arm project using Arduino for precise control and automation, suitable for various applications in robotics and automation.",
  },
  {
    title: "3D Model of a House's Roof Frame",
    description: "Blender, 3D Modeling",
    content: "A detailed 3D model of a house's roof frame created using Blender, showcasing structural design and architectural elements.",
  },
  {
    title: "3D Model of a House's Interior",
    description: "Blender, 3D Modeling",
    content: "A comprehensive 3D model of a house's interior created using Blender, highlighting furniture arrangement and spatial design.",
  },
  {
    title: "3D Model of a House's Exterior",
    description: "Blender, 3D Modeling",
    content: "An exterior 3D model of a house created using Blender, focusing on architectural aesthetics and landscaping.",
  }
]

export function ProjectsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })
  const controls = useAnimation()

  useEffect(() => {
    if (isInView) {
      controls.start("visible")
    }
  }, [isInView, controls])

  return (
    <section id="projects" className="py-16 bg-muted/20">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={controls}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.1 }
            }
          }}
        >
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
            }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-2">Projects</h2>
            <p className="text-muted-foreground text-sm">Selected work across various disciplines</p>
          </motion.div>

          <motion.div
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.05 }
              }
            }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } }
                }}
                className="group"
              >
                <div className="rounded-xl border bg-card text-card-foreground p-5 shadow-sm hover:shadow-md hover:bg-accent/30 transition-all duration-200 cursor-pointer">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-base mb-1 group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-xs text-primary font-medium mb-2">
                        {project.description}
                      </p>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {project.content}
                      </p>
                    </div>
                    <div className="ml-4 opacity-0 group-hover:opacity-100 transition-opacity">
                      <svg className="w-4 h-4 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}