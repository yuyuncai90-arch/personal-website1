"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog"
import { Github, Linkedin, Mail, Twitter, Heart, Zap, Coffee } from "lucide-react"
import { portfolioContent } from "@/lib/content"
import { useState } from "react"

export function Footer() {
  const { hero, ui } = portfolioContent
  const [isHovered, setIsHovered] = useState(false)

  return (
    <footer className="py-32 px-4 bg-background relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-12 left-12 w-48 h-48 bg-primary/20 rounded-[2rem] opacity-60 rotate-12 animate-float shadow-brutal" />
        <div className="absolute bottom-12 right-12 w-56 h-56 bg-secondary/20 rounded-[2rem] opacity-50 animate-pulse shadow-brutal" />
        <div className="absolute top-1/2 left-1/3 w-32 h-32 bg-accent/20 rounded-[2rem] rotate-45 animate-morphing shadow-brutal" />

        {[...Array(10)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-ping"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.5}s`,
              animationDuration: `${3 + Math.random() * 2}s`,
            }}
          >
            <div className="w-2 h-2 bg-primary rounded-[1rem] shadow-brutal" />
          </div>
        ))}
      </div>

      <div className="max-w-5xl mx-auto text-center relative z-10">
        <Card
          className="p-16 md:p-20 rounded-[2rem] shadow-brutal border-4 border-foreground bg-card relative overflow-hidden group hover:shadow-xl transition-all duration-500 neo-hover"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className="absolute top-0 left-0 w-36 h-36 bg-primary rounded-br-[2rem] group-hover:scale-110 transition-transform duration-500 shadow-brutal" />
          <div className="absolute bottom-0 right-0 w-32 h-32 bg-secondary rounded-tl-[2rem] group-hover:scale-110 transition-transform duration-500 shadow-brutal" />

          <div className="absolute inset-0 bg-muted/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[2rem]" />

          <div className="relative z-10">
            <div className="mb-12">
              <div className="inline-flex items-center px-8 py-4 bg-muted rounded-[2rem] text-muted-foreground font-black mb-8 border-4 border-foreground shadow-brutal">
                <Zap className="w-6 h-6 mr-3 animate-bounce text-accent" />
                {ui.footer.title}
                <Heart className="w-6 h-6 ml-3 text-destructive animate-pulse" />
              </div>
              <h2 className="text-5xl md:text-7xl font-black text-foreground mb-8 bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent leading-tight">
                {ui.footer.cta}
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto font-medium leading-relaxed">
                在
                <span className="relative inline-block bg-blue-500/30 px-2 py-1 rounded-lg">
                  环境设计和产品
                </span>
                项目中，我关注空间布局、视觉系统和整体调性，力求每一件作品都兼具功能性与艺术性。通过多领域的创作实践，我不断探索设计与创意的交汇点，将灵感转化为有价值的视觉表达。
              </p>
            </div>

            <Button
              asChild
              size="lg"
              className="rounded-[2rem] bg-primary hover:bg-primary/90 text-primary-foreground px-16 py-8 font-black text-xl shadow-brutal hover:shadow-xl transition-all duration-500 hover:scale-110 hover:-rotate-2 mb-16 border-4 border-foreground"
            >
              <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
                <Mail className="w-7 h-7 mr-4 animate-bounce" />
                {ui.buttons.startConversation}
                <Zap className="w-7 h-7 ml-4" />
              </a>
            </Button>

            <div className="flex gap-8 justify-center mb-16">
              <Dialog>
                <DialogTrigger asChild>
                  <button
                    className="group/social p-8 bg-card rounded-[2rem] hover:bg-muted transition-all duration-500 hover:scale-110 hover:-rotate-2 border-4 border-foreground hover:border-primary shadow-brutal hover:shadow-xl cursor-pointer"
                  >
                    <img src="/images/w.png" alt="WeChat" className="w-10 h-10 object-cover" />
                  </button>
                </DialogTrigger>
                <DialogContent className="p-0 bg-background border-4 border-foreground max-w-2xl max-h-[80vh] overflow-hidden" style={{ boxShadow: "var(--shadow-2xl)" }}>
                  <img src="/images/ww.jpg" alt="WeChat QR Code" className="w-full max-h-[75vh] object-contain rounded-lg" />
                </DialogContent>
              </Dialog>
              <Dialog>
                <DialogTrigger asChild>
                  <button
                    className="group/social p-8 bg-card rounded-[2rem] hover:bg-muted transition-all duration-500 hover:scale-110 hover:rotate-2 border-4 border-foreground hover:border-primary shadow-brutal hover:shadow-xl cursor-pointer"
                  >
                    <img src="/images/qq.png" alt="QQ" className="w-10 h-10 object-cover" />
                  </button>
                </DialogTrigger>
                <DialogContent className="bg-background border-4 border-foreground max-w-md" style={{ boxShadow: "var(--shadow-2xl)" }}>
                  <div className="text-center py-8">
                    <p className="text-2xl font-bold text-foreground mb-4">QQ Email</p>
                    <p className="text-xl text-primary font-mono">2667699592@qq.com</p>
                    <Button 
                      onClick={() => {
                        navigator.clipboard.writeText('2667699592@qq.com')
                      }}
                      className="mt-6 rounded-[2rem] border-2 border-foreground"
                      style={{ boxShadow: "var(--shadow-sm)" }}
                    >
                      Copy Email
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
              <Dialog>
                <DialogTrigger asChild>
                  <button
                    className="group/social p-8 bg-card rounded-[2rem] hover:bg-muted transition-all duration-500 hover:scale-110 hover:-rotate-2 border-4 border-foreground hover:border-primary shadow-brutal hover:shadow-xl cursor-pointer"
                  >
                    <img src="/images/d.png" alt="Phone" className="w-10 h-10 object-cover" />
                  </button>
                </DialogTrigger>
                <DialogContent className="bg-background border-4 border-foreground max-w-md" style={{ boxShadow: "var(--shadow-2xl)" }}>
                  <div className="text-center py-8">
                    <p className="text-2xl font-bold text-foreground mb-4">Phone Number</p>
                    <p className="text-xl text-primary font-mono">18257286283</p>
                    <Button 
                      onClick={() => {
                        navigator.clipboard.writeText('18257286283')
                      }}
                      className="mt-6 rounded-[2rem] border-2 border-foreground"
                      style={{ boxShadow: "var(--shadow-sm)" }}
                    >
                      Copy Phone
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>

          <div
            className={`absolute top-1/4 right-10 w-6 h-6 bg-accent rounded-[2rem] transition-all duration-500 shadow-brutal border-4 border-foreground ${
              isHovered ? "animate-ping" : "animate-pulse"
            }`}
          />
          <div
            className={`absolute bottom-1/3 left-10 w-4 h-4 bg-chart-2 rounded-[2rem] transition-all duration-500 shadow-brutal border-4 border-foreground ${
              isHovered ? "animate-ping" : "animate-pulse"
            }`}
            style={{ animationDelay: "0.5s" }}
          />
        </Card>

        <div className="mt-16 text-center">
          <p className="text-muted-foreground font-medium text-lg">
            © 2026 Portfolio
          </p>
        </div>
      </div>
    </footer>
  )
}
