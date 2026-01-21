"use client"

import React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Phone, MessageCircle, Github, Linkedin, Send, CheckCircle, Mail, Sparkles, Twitter } from "lucide-react"

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitted, setSubmitted] = useState(false)

  const validateForm = () => {
    const newErrors: Record<string, string> = {}
    
    if (!formData.name.trim()) {
      newErrors.name = "Name is required"
    }
    
    if (!formData.email.trim()) {
      newErrors.email = "Email is required"
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email"
    }
    
    if (!formData.message.trim()) {
      newErrors.message = "Message is required"
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters"
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validateForm()) {
      setSubmitted(true)
      setFormData({ name: "", email: "", message: "" })
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: "" }))
    }
  }

  return (
    <section id="contact" className="py-24 px-6 md:px-12 lg:px-24 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-fuchsia-500/10 via-transparent to-transparent" />
      
      <div className="max-w-6xl mx-auto relative">
        <div className="text-center mb-16">
          <p className="text-cyan-400 font-semibold text-sm tracking-widest uppercase mb-3 drop-shadow-[0_0_10px_rgba(0,255,255,0.5)]">
            Contact
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            Let's{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-fuchsia-400 bg-clip-text text-transparent">
              Work Together
            </span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Looking for industrial attachment, internship, or collaboration opportunities
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-4">Get in Touch</h3>
              <p className="text-muted-foreground leading-relaxed">
                I'm always open to discussing new projects, opportunities, or just having a chat about technology.
              </p>
            </div>
            
            <div className="space-y-4">
              <a 
                href="https://wa.me/263781102284" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl bg-card border border-lime-500/20 hover:border-lime-400/50 transition-all duration-300 group hover:shadow-[0_0_30px_rgba(132,204,22,0.15)]"
              >
                <div className="w-10 h-10 rounded-lg bg-lime-500/10 flex items-center justify-center">
                  <MessageCircle className="h-5 w-5 text-lime-400" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">WhatsApp</p>
                  <p className="text-foreground font-medium group-hover:text-lime-400 transition-colors">0781102284</p>
                </div>
              </a>
              
              <a 
                href="tel:+263781102284"
                className="flex items-center gap-4 p-4 rounded-xl bg-card border border-cyan-500/20 hover:border-cyan-400/50 transition-all duration-300 group hover:shadow-[0_0_30px_rgba(0,255,255,0.15)]"
              >
                <div className="w-10 h-10 rounded-lg bg-cyan-500/10 flex items-center justify-center">
                  <Phone className="h-5 w-5 text-cyan-400" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Phone</p>
                  <p className="text-foreground font-medium group-hover:text-cyan-400 transition-colors">0781102284</p>
                </div>
              </a>

              <a 
                href="mailto:hellingtonvunganayi@gmail.com"
                className="flex items-center gap-4 p-4 rounded-xl bg-card border border-fuchsia-500/20 hover:border-fuchsia-400/50 transition-all duration-300 group hover:shadow-[0_0_30px_rgba(255,0,255,0.15)]"
              >
                <div className="w-10 h-10 rounded-lg bg-fuchsia-500/10 flex items-center justify-center">
                  <Mail className="h-5 w-5 text-fuchsia-400" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="text-foreground font-medium group-hover:text-fuchsia-400 transition-colors">hellingtonvunganayi@gmail.com</p>
                </div>
              </a>
            </div>

            <div className="flex gap-3">
              <a 
                href="https://github.com/THV-tech" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-lg bg-card border border-cyan-500/20 flex items-center justify-center text-muted-foreground hover:text-cyan-400 hover:border-cyan-400/50 hover:shadow-[0_0_20px_rgba(0,255,255,0.2)] transition-all duration-300"
                aria-label="GitHub Profile"
              >
                <Github className="h-5 w-5" />
              </a>
              <a 
                href="https://www.linkedin.com/in/hellington-vunganayi-00305132b" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-lg bg-card border border-fuchsia-500/20 flex items-center justify-center text-muted-foreground hover:text-fuchsia-400 hover:border-fuchsia-400/50 hover:shadow-[0_0_20px_rgba(255,0,255,0.2)] transition-all duration-300"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a 
                href="https://x.com/MrBlackBouy" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-lg bg-card border border-lime-500/20 flex items-center justify-center text-muted-foreground hover:text-lime-400 hover:border-lime-400/50 hover:shadow-[0_0_20px_rgba(132,204,22,0.2)] transition-all duration-300"
                aria-label="X (Twitter) Profile"
              >
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="p-8 rounded-2xl bg-card border border-cyan-500/20 hover:border-cyan-500/30 transition-all duration-300">
              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-lime-500/10 border border-lime-500/30 flex items-center justify-center mx-auto mb-6 shadow-[0_0_30px_rgba(132,204,22,0.3)]">
                    <CheckCircle className="h-8 w-8 text-lime-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">Message Sent!</h3>
                  <p className="text-muted-foreground mb-6">
                    Thank you for reaching out. I'll get back to you soon.
                  </p>
                  <Button 
                    variant="outline" 
                    onClick={() => setSubmitted(false)}
                    className="bg-transparent border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10 hover:border-cyan-400"
                  >
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="name" className="text-foreground font-medium">Name</Label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="mt-2 bg-background border-border focus:border-cyan-400 focus:ring-cyan-400/20"
                        placeholder="Your name"
                      />
                      {errors.name && (
                        <p className="text-orange-400 text-sm mt-1.5">{errors.name}</p>
                      )}
                    </div>
                    <div>
                      <Label htmlFor="email" className="text-foreground font-medium">Email</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="mt-2 bg-background border-border focus:border-cyan-400 focus:ring-cyan-400/20"
                        placeholder="your@email.com"
                      />
                      {errors.email && (
                        <p className="text-orange-400 text-sm mt-1.5">{errors.email}</p>
                      )}
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="message" className="text-foreground font-medium">Message</Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      className="mt-2 bg-background border-border focus:border-cyan-400 focus:ring-cyan-400/20 min-h-36 resize-none"
                      placeholder="Tell me about your project or opportunity..."
                    />
                    {errors.message && (
                      <p className="text-orange-400 text-sm mt-1.5">{errors.message}</p>
                    )}
                  </div>
                  <Button 
                    type="submit" 
                    size="lg" 
                    className="w-full gap-2 bg-gradient-to-r from-cyan-500 to-fuchsia-500 hover:from-cyan-400 hover:to-fuchsia-400 text-background shadow-[0_0_30px_rgba(0,255,255,0.3)] hover:shadow-[0_0_40px_rgba(0,255,255,0.5)] transition-all duration-300"
                  >
                    <Sparkles className="h-4 w-4" />
                    Send Message
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
