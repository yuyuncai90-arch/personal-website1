"use client";
import { useEffect, useRef, useState } from "react";
const danmuTexts = ["追求商业与艺术的中间值","INFP","03","无情的画画机器","环境设计小白","略懂CAD","PS AI 轮番上阵","排版控上线","设计即生活","灵感永动机","数据也要美美的","详情页排版","创意 + 实用并重","逻辑控与美感派","插画小白也要出彩","喜欢空白和留白","Sketch / Figma 侦探","动效有趣派","喜欢打破常规","审美爆表（自夸一下）","产品思维在路上","UI / UX 爱好者","色彩游戏玩家","永远在找新字体","设计是我的超能力","家有小猫"];
const colors = ["#2F80ED","#3B82F6","#2563EB","#60A5FA","#38BDF8","#0EA5E9","#22D3EE","#7C3AED","#4F46E5","#A5B4FC"];
const numTracks = 8;
const bottomMargin = 60;
function randomColor() { return colors[Math.floor(Math.random()*colors.length)]; }
export function Danmaku() {
 const containerRef = useRef<HTMLDivElement>(null);
 const [inputValue, setInputValue] = useState("");
 const tracksRef = useRef<boolean[]>(new Array(numTracks).fill(false));
 useEffect(() => {
 const style = document.createElement("style");
 style.textContent = ".dm-item { position: absolute; white-space: nowrap; font-weight: bold; font-size: 16px; padding: 2px 8px; border-radius: 12px; pointer-events: auto; text-shadow: 1px 1px 2px rgba(0,0,0,0.3); }";
 document.head.appendChild(style);
 const container = containerRef.current;
 if (!container) return;
 const trackHeight = (container.clientHeight - bottomMargin) / numTracks;
 const tracks = tracksRef.current;
 const createDanmu = (text) => {
 if (!text) return;
 const availableTracks = tracks.map((t,i) => t ? -1 : i).filter(i => i !== -1);
 if (availableTracks.length === 0) return;
 const trackIndex = availableTracks[Math.floor(Math.random() * availableTracks.length)];
 tracks[trackIndex] = true;
 const danmu = document.createElement("div");
 danmu.className = "dm-item";
 danmu.textContent = text;
 danmu.style.color = randomColor();
 danmu.style.top = (trackIndex * trackHeight) + "px";
 container.appendChild(danmu);
 const danmuWidth = danmu.offsetWidth;
 const containerWidth = container.clientWidth;
 const duration = 8000 + Math.random() * 5000;
 const startTime = performance.now();
 let paused = false;
 let pauseStart = 0;
 let totalPaused = 0;
 function animate(time) {
 if (paused) { pauseStart = time; requestAnimationFrame(animate); return; }
 const elapsed = time - startTime - totalPaused;
 const progress = elapsed / duration;
 if (progress >= 1) { if (container.contains(danmu)) container.removeChild(danmu); tracks[trackIndex] = false; return; }
 danmu.style.transform = `translateX(${containerWidth - (containerWidth + danmuWidth) * progress}px)`;
 requestAnimationFrame(animate);
 }
 danmu.addEventListener("mouseenter", () => { paused = true; });
 danmu.addEventListener("mouseleave", () => { paused = false; if (pauseStart) totalPaused += performance.now() - pauseStart; });
 danmu.addEventListener("touchstart", () => { paused = true; });
 danmu.addEventListener("touchend", () => { paused = false; if (pauseStart) totalPaused += performance.now() - pauseStart; });
 requestAnimationFrame(animate);
 };
 createDanmu(danmuTexts[Math.floor(Math.random() * danmuTexts.length)]);
 const interval = setInterval(() => { createDanmu(danmuTexts[Math.floor(Math.random() * danmuTexts.length)]); }, 1000);
 return () => clearInterval(interval);
 }, []);
 const handleSend = () => {
 if (!inputValue.trim() || !containerRef.current) return;
 const container = containerRef.current;
 const trackHeight = (container.clientHeight - bottomMargin) / numTracks;
 const tracks = tracksRef.current;
 const availableTracks = tracks.map((t,i) => t ? -1 : i).filter(i => i !== -1);
 if (availableTracks.length === 0) return;
 const trackIndex = availableTracks[Math.floor(Math.random() * availableTracks.length)];
 tracks[trackIndex] = true;
 const danmu = document.createElement("div");
 danmu.className = "dm-item";
 danmu.textContent = inputValue.trim();
 danmu.style.color = randomColor();
 danmu.style.top = (trackIndex * trackHeight) + "px";
 container.appendChild(danmu);
 const danmuWidth = danmu.offsetWidth;
 const containerWidth = container.clientWidth;
 const duration = 8000 + Math.random() * 5000;
 const startTime = performance.now();
 let paused = false;
 let pauseStart = 0;
 let totalPaused = 0;
 function animate(time) {
 if (paused) { pauseStart = time; requestAnimationFrame(animate); return; }
 const elapsed = time - startTime - totalPaused;
 const progress = elapsed / duration;
 if (progress >= 1) { if (container.contains(danmu)) container.removeChild(danmu); tracks[trackIndex] = false; return; }
 danmu.style.transform = `translateX(${containerWidth - (containerWidth + danmuWidth) * progress}px)`;
 requestAnimationFrame(animate);
 }
 danmu.addEventListener("mouseenter", () => { paused = true; });
 danmu.addEventListener("mouseleave", () => { paused = false; if (pauseStart) totalPaused += performance.now() - pauseStart; });
 danmu.addEventListener("touchstart", () => { paused = true; });
 danmu.addEventListener("touchend", () => { paused = false; if (pauseStart) totalPaused += performance.now() - pauseStart; });
 requestAnimationFrame(animate);
 setInputValue("");
 };
 const handleKeyDown = (e) => { if (e.key === "Enter") handleSend(); };
 return (<div className="relative w-full">
 <div ref={containerRef} className="relative w-full h-48 overflow-hidden rounded-lg bg-muted/30 border border-border/20" />
 <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex items-center gap-2 p-2">
 <input type="text" value={inputValue} onChange={(e) => setInputValue(e.target.value)} onKeyDown={handleKeyDown} placeholder="输入弹幕..." className="w-64 px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" />
 <button onClick={handleSend} className="px-4 py-2 text-sm text-white bg-blue-500 rounded-md hover:bg-blue-600 transition-colors">发送</button>
 </div>
 </div>);
}
