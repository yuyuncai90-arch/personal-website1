"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog"
import { ScrollArea } from "@/components/ui/scroll-area"
import { ExternalLink, Github, Star, Zap, ChevronLeft, ChevronRight, ZoomIn, ZoomOut, RotateCcw } from "lucide-react"
import { portfolioContent } from "@/lib/content"
import Image from "next/image"
import { useState, useCallback, useEffect } from "react"

const leftImages = [
  "/images/1.png",
  "/images/2.png",
  "/images/3.png",
  "/images/4.png",
  "/images/5.png",
]

const rightImages = [
  "/images/right1.jpg",
  "/images/right2.jpg",
  "/images/right3.jpg",
  "/images/right4.jpg",
  "/images/right5.jpg",
]

function ImageCarousel({ images }: { images: string[] }) {
  const [currentSlide, setCurrentSlide] = useState(0)

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % images.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + images.length) % images.length)
  }

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
  }

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide()
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="relative aspect-[3/4] rounded-[2rem] overflow-hidden border-4 border-foreground" style={{ boxShadow: "var(--shadow-2xl)" }}>
      {images.map((image, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-500 ease-in-out ${index === currentSlide ? "opacity-100" : "opacity-0"}`}
        >
          <Image
            src={image}
            alt={`Slide ${index + 1}`}
            fill
            className="object-cover"
          />
        </div>
      ))}

      <button
        onClick={prevSlide}
        className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-background/80 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-background transition-colors border-2 border-foreground"
        style={{ boxShadow: "var(--shadow-md)" }}
      >
        <ChevronLeft className="w-4 h-4" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-background/80 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-background transition-colors border-2 border-foreground"
        style={{ boxShadow: "var(--shadow-md)" }}
      >
        <ChevronRight className="w-4 h-4" />
      </button>

      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-2 h-2 rounded-full transition-all duration-300 border-2 border-foreground ${
              index === currentSlide ? "bg-primary scale-125" : "bg-background/50 hover:bg-background/80"
            }`}
          />
        ))}
      </div>
    </div>
  )
}

export function ProjectsSection() {
  const { projects, ui } = portfolioContent
  const displayProjects = projects.list.slice(0, 2)

  return (
    <section id="projects" className="py-32 px-4 bg-background relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-pulse"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.5}s`,
              animationDuration: `${4 + Math.random() * 4}s`,
            }}
          >
            <div
              className={`w-6 h-6 rounded-full opacity-20 ${
                i % 3 === 0 ? "bg-primary" : i % 3 === 1 ? "bg-secondary" : "bg-accent"
              }`}
            />
          </div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20 relative">
          <div
            className="inline-flex items-center px-8 py-4 bg-card border-4 border-foreground rounded-[2rem] text-card-foreground font-black mb-8"
            style={{ boxShadow: "var(--shadow-md)" }}
          >
            <Star className="w-6 h-6 mr-3 text-primary animate-spin" />
            {projects.title}
            <Zap className="w-6 h-6 ml-3 text-accent" />
          </div>
          <h2 className="text-6xl md:text-8xl font-black text-foreground mb-8 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            {projects.subtitle}
          </h2>
          <p className="text-2xl text-muted-foreground max-w-3xl mx-auto font-medium">{projects.description}</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-20">
          <div className="lg:col-span-1 flex flex-col gap-6">
            <ImageCarousel images={leftImages} />
          </div>

          <div className="lg:col-span-2 space-y-6">
            <Card
              key="card1"
              className="group rounded-[2rem] p-8 border-4 border-foreground bg-card hover:bg-muted/50 hover:-translate-y-2 hover:rotate-1 transition-all duration-500 relative overflow-hidden"
              style={{ boxShadow: "var(--shadow-lg)" }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10">
                <div className="flex items-start gap-6">
                  <div className="relative w-32 h-32 rounded-[1.5rem] overflow-hidden flex-shrink-0 group-hover:scale-110 transition-transform duration-300 border-4 border-foreground" style={{ boxShadow: "var(--shadow-md)" }}>
                    <Image 
                      src="/images/a1.jpg" 
                      alt="一次性雨衣" 
                      fill 
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-2xl font-black text-foreground mb-3 group-hover:text-primary transition-colors duration-300">一次性雨衣</h4>
                    <p className="text-muted-foreground mb-4 leading-relaxed">参与商品主图、详情页设计，基本图片元素由ai出图，针对用户痛点提炼雨衣大帽檐、加长、便携等卖点，场景化图片烘托雨后清新风格，优化商品视觉表现与信息层级，提升用户浏览体验与活动点击率。</p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {["电商视觉", "AI辅助", "主图设计"].map((tech, i) => (
                        <span key={tech} className={`px-3 py-1 rounded-xl text-xs font-bold border-2 border-foreground transition-all duration-300 hover:scale-110 ${i % 2 === 0 ? "bg-primary/20 text-primary" : "bg-secondary/20 text-secondary"}`} style={{ boxShadow: "var(--shadow-xs)" }}>{tech}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            <Card
              key="card2"
              className="group rounded-[2rem] p-8 border-4 border-foreground bg-card hover:bg-muted/50 hover:-translate-y-2 hover:rotate-1 transition-all duration-500 relative overflow-hidden"
              style={{ boxShadow: "var(--shadow-lg)" }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10">
                <div className="flex items-start gap-6">
                  <Dialog>
                    <div className="flex flex-col items-center">
                      <DialogTrigger asChild>
                        <div className="relative w-32 h-32 rounded-[1.5rem] overflow-hidden flex-shrink-0 group-hover:scale-110 transition-transform duration-300 border-4 border-foreground cursor-pointer" style={{ boxShadow: "var(--shadow-md)" }}>
                          <div className="absolute inset-0 overflow-hidden">
                            <Image 
                              src="/images/a.jpg" 
                              alt="品牌视觉" 
                              width={128} 
                              height={256}
                              className="w-full"
                              style={{ animation: 'scrollUp 50s linear infinite' }}
                            />
                          </div>
                          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </div>
                      </DialogTrigger>
                      <span className="text-[10px] text-gray-400 mt-2">点击查看大图</span>
                    </div>
                    <DialogContent className="p-0 bg-background border-4 border-foreground max-w-5xl max-h-[90vh] overflow-hidden" style={{ boxShadow: "var(--shadow-2xl)" }}>
                      <div className="flex flex-col h-[90vh]">
                        <div className="flex justify-center gap-2 p-4 border-b-4 border-foreground bg-card">
                          <Button 
                            size="icon" 
                            onClick={(e) => {
                              e.stopPropagation()
                              const imgContainer = document.getElementById('zoomable-image')
                              if (imgContainer) {
                                const currentScale = parseFloat(imgContainer.style.transform?.replace('scale(', '').replace(')', '') || '1')
                                imgContainer.style.transform = `scale(${Math.min(currentScale + 0.25, 3)})`
                              }
                            }}
                            className="border-2 border-foreground"
                            style={{ boxShadow: "var(--shadow-sm)" }}
                          >
                            <ZoomIn className="w-4 h-4" />
                          </Button>
                          <Button 
                            size="icon" 
                            onClick={(e) => {
                              e.stopPropagation()
                              const imgContainer = document.getElementById('zoomable-image')
                              if (imgContainer) {
                                const currentScale = parseFloat(imgContainer.style.transform?.replace('scale(', '').replace(')', '') || '1')
                                imgContainer.style.transform = `scale(${Math.max(currentScale - 0.25, 0.5)})`
                              }
                            }}
                            className="border-2 border-foreground"
                            style={{ boxShadow: "var(--shadow-sm)" }}
                          >
                            <ZoomOut className="w-4 h-4" />
                          </Button>
                          <Button 
                            size="icon" 
                            onClick={(e) => {
                              e.stopPropagation()
                              const imgContainer = document.getElementById('zoomable-image')
                              if (imgContainer) {
                                imgContainer.style.transform = 'scale(1)'
                              }
                            }}
                            className="border-2 border-foreground"
                            style={{ boxShadow: "var(--shadow-sm)" }}
                          >
                            <RotateCcw className="w-4 h-4" />
                          </Button>
                        </div>
                        <div className="flex-1 p-4 overflow-auto" style={{ maxHeight: 'calc(90vh - 80px)' }}>
                          <div id="zoomable-image" className="transition-transform duration-200 origin-top-left">
                            <Image 
                              src="/images/a.jpg" 
                              alt="品牌视觉" 
                              width={800} 
                              height={1600}
                              className="rounded-lg"
                            />
                          </div>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                  <div className="flex-1">
                    <h4 className="text-2xl font-black text-foreground mb-3 group-hover:text-primary transition-colors duration-300">详情页</h4>
                    <p className="text-muted-foreground mb-4 leading-relaxed">构建整体设计思路框架，确定人物动作参考，以及雨衣、场景提示词，确保前后整体风格统一。</p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {["框架", "人物动作", "场景提示", "风格统一"].map((tech, i) => (
                        <span key={tech} className={`px-3 py-1 rounded-xl text-xs font-bold border-2 border-foreground transition-all duration-300 hover:scale-110 ${i % 2 === 0 ? "bg-primary/20 text-primary" : "bg-secondary/20 text-secondary"}`} style={{ boxShadow: "var(--shadow-xs)" }}>{tech}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 flex flex-col gap-6">
            <ImageCarousel images={rightImages} />
          </div>

          <div className="lg:col-span-2 space-y-6">
            <Card
              key="card3"
              className="group rounded-[2rem] p-8 border-4 border-foreground bg-card hover:bg-muted/50 hover:-translate-y-2 hover:rotate-1 transition-all duration-500 relative overflow-hidden"
              style={{ boxShadow: "var(--shadow-lg)" }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10">
                <div className="flex items-start gap-6">
                  <div className="relative w-32 h-32 rounded-[1.5rem] overflow-hidden flex-shrink-0 group-hover:scale-110 transition-transform duration-300 border-4 border-foreground" style={{ boxShadow: "var(--shadow-md)" }}>
                    <Image src="/images/b1.jpg" alt="活动视觉" fill className="object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-2xl font-black text-foreground mb-3 group-hover:text-primary transition-colors duration-300">一次性袜子</h4>
                    <p className="text-muted-foreground mb-4 leading-relaxed">负责商品主图、详情页及活动Banner的设计制作，提炼产品核心卖点（加厚、舒适、透气、日常），通过视觉元素突出卖点。配合运营，保证页面视觉风格统一、信息层级清晰。</p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {["主图", "卖点", "视觉风格"].map((tech, i) => (
                        <span key={tech} className={`px-3 py-1 rounded-xl text-xs font-bold border-2 border-foreground transition-all duration-300 hover:scale-110 ${i % 2 === 0 ? "bg-primary/20 text-primary" : "bg-secondary/20 text-secondary"}`} style={{ boxShadow: "var(--shadow-xs)" }}>{tech}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            <Card
              key="card4"
              className="group rounded-[2rem] p-8 border-4 border-foreground bg-card hover:bg-muted/50 hover:-translate-y-2 hover:rotate-1 transition-all duration-500 relative overflow-hidden"
              style={{ boxShadow: "var(--shadow-lg)" }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10">
                <div className="flex items-start gap-6">
                  <Dialog>
                    <div className="flex flex-col items-center">
                      <DialogTrigger asChild>
                        <div className="relative w-32 h-32 rounded-[1.5rem] overflow-hidden flex-shrink-0 group-hover:scale-110 transition-transform duration-300 border-4 border-foreground cursor-pointer" style={{ boxShadow: "var(--shadow-md)" }}>
                          <div className="absolute inset-0 overflow-hidden">
                            <Image 
                              src="/images/b.jpg" 
                              alt="UI界面" 
                              width={128} 
                              height={256}
                              className="w-full"
                              style={{ animation: 'scrollUp 60s linear infinite' }}
                            />
                          </div>
                          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </div>
                      </DialogTrigger>
                      <span className="text-[10px] text-gray-400 mt-2">点击查看大图</span>
                    </div>
                    <DialogContent className="p-0 bg-background border-4 border-foreground max-w-5xl max-h-[90vh] overflow-hidden" style={{ boxShadow: "var(--shadow-2xl)" }}>
                      <div className="flex flex-col h-[90vh]">
                        <div className="flex justify-center gap-2 p-4 border-b-4 border-foreground bg-card">
                          <Button 
                            size="icon" 
                            onClick={(e) => {
                              e.stopPropagation()
                              const imgContainer = document.getElementById('zoomable-image-card4')
                              if (imgContainer) {
                                const currentScale = parseFloat(imgContainer.style.transform?.replace('scale(', '').replace(')', '') || '1')
                                imgContainer.style.transform = `scale(${Math.min(currentScale + 0.25, 3)})`
                              }
                            }}
                            className="border-2 border-foreground"
                            style={{ boxShadow: "var(--shadow-sm)" }}
                          >
                            <ZoomIn className="w-4 h-4" />
                          </Button>
                          <Button 
                            size="icon" 
                            onClick={(e) => {
                              e.stopPropagation()
                              const imgContainer = document.getElementById('zoomable-image-card4')
                              if (imgContainer) {
                                const currentScale = parseFloat(imgContainer.style.transform?.replace('scale(', '').replace(')', '') || '1')
                                imgContainer.style.transform = `scale(${Math.max(currentScale - 0.25, 0.5)})`
                              }
                            }}
                            className="border-2 border-foreground"
                            style={{ boxShadow: "var(--shadow-sm)" }}
                          >
                            <ZoomOut className="w-4 h-4" />
                          </Button>
                          <Button 
                            size="icon" 
                            onClick={(e) => {
                              e.stopPropagation()
                              const imgContainer = document.getElementById('zoomable-image-card4')
                              if (imgContainer) {
                                imgContainer.style.transform = 'scale(1)'
                              }
                            }}
                            className="border-2 border-foreground"
                            style={{ boxShadow: "var(--shadow-sm)" }}
                          >
                            <RotateCcw className="w-4 h-4" />
                          </Button>
                        </div>
                        <div className="flex-1 p-4 overflow-auto" style={{ maxHeight: 'calc(90vh - 80px)' }}>
                          <div id="zoomable-image-card4" className="transition-transform duration-200 origin-top-left">
                            <Image 
                              src="/images/b.jpg" 
                              alt="UI界面" 
                              width={800} 
                              height={1600}
                              className="rounded-lg"
                            />
                          </div>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                  <div className="flex-1">
                    <h4 className="text-2xl font-black text-foreground mb-3 group-hover:text-primary transition-colors duration-300">详情页</h4>
                    <p className="text-muted-foreground mb-4 leading-relaxed">突出秋冬加厚卖点，针对用户痛点清晰表达蓬松柔软、加长等设计，提升页面视觉吸引力和信息传达效率。</p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {["突出卖点", "表达设计", "视觉吸引", "信息传达"].map((tech, i) => (
                        <span key={tech} className={`px-3 py-1 rounded-xl text-xs font-bold border-2 border-foreground transition-all duration-300 hover:scale-110 ${i % 2 === 0 ? "bg-primary/20 text-primary" : "bg-secondary/20 text-secondary"}`} style={{ boxShadow: "var(--shadow-xs)" }}>{tech}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
