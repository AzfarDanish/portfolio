"use client"

import { useEffect, useRef, useState } from "react"
import { Facebook, Github, Linkedin, Mail, MapPin } from "lucide-react"
import Link from "next/link"
import { motion, useAnimation, useInView } from "framer-motion"

export function ContactSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })
  const controls = useAnimation()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [website, setWebsite] = useState('') // honeypot
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState('')
  const [statusType, setStatusType] = useState<'info' | 'success' | 'error'>('info')
  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    if (isInView) {
      controls.start("visible")
    }
  }, [isInView, controls])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setStatus('')
    setStatusType('info')
    setErrors({})

    // Simple client-side validation
    const validate = () => {
      const nextErrors: Record<string, string> = {}
      if (!name || name.trim().length < 2) nextErrors.name = 'Please enter your name (min 2 characters).'
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!email || !emailRegex.test(email)) nextErrors.email = 'Please enter a valid email address.'
      if (!subject || subject.trim().length < 3) nextErrors.subject = 'Subject must be at least 3 characters.'
      if (!message || message.trim().length < 10) nextErrors.message = 'Message must be at least 10 characters.'
      // Honeypot: if filled, treat as spam
      if (website && website.trim().length > 0) nextErrors.website = 'Spam detected.'
      setErrors(nextErrors)
      return Object.keys(nextErrors).length === 0
    }

    if (!validate()) {
      setStatus('Please fix the errors above and try again.')
      setStatusType('error')
      setLoading(false)
      return
    }

    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, subject, message }),
      })

      if (response.ok) {
        setStatus('Message sent successfully!')
        setStatusType('success')
        setName('')
        setEmail('')
        setSubject('')
        setMessage('')
      } else {
        setStatus('Failed to send message. Please try again.')
        setStatusType('error')
      }
    } catch (error) {
      setStatus('An error occurred. Please try again.')
      setStatusType('error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contact" className="py-16 bg-background">
      <div className="max-w-4xl mx-auto px-4">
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
            <h2 className="text-3xl font-bold mb-2">Contact</h2>
            <p className="text-muted-foreground text-sm">Let's connect and collaborate</p>
          </motion.div>

          <motion.div
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.05 }
              }
            }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-8"
          >
            {/* Contact Info */}
            <motion.div
              variants={{
                hidden: { opacity: 0, x: -20 },
                visible: { opacity: 1, x: 0, transition: { duration: 0.4 } }
              }}
            >
              <div className="rounded-xl border bg-card text-card-foreground p-6 shadow-sm">
                <h3 className="font-semibold mb-4">Get in touch</h3>
                
                <div className="space-y-4 mb-6">
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-primary" />
                    <span className="text-sm">azfardns@gmail.com</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="h-4 w-4 text-primary" />
                    <span className="text-sm">KPM Beranang</span>
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-medium mb-3">Connect with me</h4>
                  <div className="flex gap-3">
                    <Link 
                      href="https://github.com/azfardanish" 
                      className="flex items-center justify-center w-9 h-9 rounded-lg border bg-accent/40 hover:bg-accent text-foreground transition-colors"
                      aria-label="GitHub"
                    >
                      <Github className="h-4 w-4" />
                    </Link>
                    <Link 
                      href="https://linkedin.com/in/azfardanish" 
                      className="flex items-center justify-center w-9 h-9 rounded-lg border bg-accent/40 hover:bg-accent text-foreground transition-colors"
                      aria-label="LinkedIn"
                    >
                      <Linkedin className="h-4 w-4" />
                    </Link>
                    <Link 
                      href="https://facebook.com/azfardanish" 
                      className="flex items-center justify-center w-9 h-9 rounded-lg border bg-accent/40 hover:bg-accent text-foreground transition-colors"
                      aria-label="Facebook"
                    >
                      <Facebook className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              variants={{
                hidden: { opacity: 0, x: 20 },
                visible: { opacity: 1, x: 0, transition: { duration: 0.4 } }
              }}
            >
              <div className="rounded-xl border bg-card text-card-foreground p-6 shadow-sm">
                <h3 className="font-semibold mb-4">Send a message</h3>
                
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="name" className="block text-xs font-medium mb-1">
                        Name
                      </label>
                      <input
                        id="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-3 py-2 text-sm rounded-md border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50"
                        placeholder="Your name"
                        required
                      />
                      {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name}</p>}
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-xs font-medium mb-1">
                        Email
                      </label>
                      <input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-3 py-2 text-sm rounded-md border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50"
                        placeholder="Your email"
                        required
                      />
                      {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="subject" className="block text-xs font-medium mb-1">
                      Subject
                    </label>
                    <input
                      id="subject"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full px-3 py-2 text-sm rounded-md border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50"
                      placeholder="Subject"
                      required
                    />
                    {errors.subject && <p className="text-xs text-red-600 mt-1">{errors.subject}</p>}
                  </div>
                  
                  <div>
                    <label htmlFor="message" className="block text-xs font-medium mb-1">
                      Message
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      maxLength={500}
                      className="w-full px-3 py-2 text-sm rounded-md border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 resize-none"
                      placeholder="Your message"
                      required
                    />
                    <div className="flex items-center justify-between mt-1">
                      {errors.message ? (
                        <p className="text-xs text-red-600">{errors.message}</p>
                      ) : (
                        <p className="text-xs text-muted-foreground">Tell me a bit about your project or question.</p>
                      )}
                      <p className="text-xs text-muted-foreground">{message.length}/500</p>
                    </div>
                  </div>

                  {/* Honeypot field - hidden from users but visible to bots */}
                  <div className="sr-only">
                    <label htmlFor="website">Website</label>
                    <input
                      id="website"
                      name="website"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                      placeholder="Your website"
                      aria-hidden="true"
                      tabIndex={-1}
                    />
                    {errors.website && <p className="text-xs text-red-600 mt-1">{errors.website}</p>}
                  </div>
                  
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-medium py-2 px-4 rounded-md transition-colors disabled:opacity-50"
                  >
                    {loading ? 'Sending...' : 'Send Message'}
                  </button>
                  {/* Status region for assistive technologies */}
                  {status && (
                    <p
                      className={`text-sm text-center mt-2 ${statusType === 'error' ? 'text-red-600' : statusType === 'success' ? 'text-green-600' : 'text-gray-600'}`}
                      role="status"
                      aria-live="polite"
                    >
                      {status}
                    </p>
                  )}
                </form>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { delay: 0.4 } }
            }}
            className="mt-12 pt-6 border-t text-center"
          >
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} Azfar Danish. All rights reserved.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}