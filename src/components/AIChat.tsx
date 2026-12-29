"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, X, Send } from "lucide-react";
import { projects, type ProjectType } from "@/data/projects";
import { skillCategories } from "@/data/skills";

type Message = {
  role: "user" | "bot";
  text: string;
};

const suggestions = [
  "Skills & Technologies",
  "Featured Projects",
  "Work Experience",
  "Contact Information",
  "TechJobs Platform",
  "POS System Architecture",
  ".NET Core Expertise",
  "Database Experience"
];

const titlesOf = (type: ProjectType) => projects.filter((p) => p.type === type).map((p) => `• ${p.title}`);

// Professional response database
const responses = {
  skills: [
    "**Technical Skills:**",
    ...skillCategories.flatMap((c) => ["", `**${c.title}:**`, `• ${c.skills.join(", ")}`]),
  ].join("\n"),

  projects: [
    "**Featured Projects Portfolio:**",
    "",
    "**Professional Contributions:**",
    ...titlesOf("professional contribution"),
    "",
    "**Personal Projects:**",
    ...titlesOf("personal project"),
    "",
    `Plus ${titlesOf("other").length} practice projects in the Projects section.`,
  ].join("\n"),

  experience: `**Professional Experience:**

**Jr. Officer (Software Developer), IT Department** | Fashion Tax Ltd, Dhaka | September 2025 - Present

**Key Responsibilities:**
• Maintaining and enhancing features of a large-scale POS system
• Developing and maintaining web applications with ASP.NET Core Web API and MVC
• Building responsive interfaces with React and Next.js
• Contributing to internal systems, including an exam management platform`,

  contact: `**Contact Information & Professional Links:**

📧 **Email:** mdhabibnstu@gmail.com
📱 **WhatsApp:** +88 01581901743
📍 **Location:** Wireless, Mohakhali, Dhaka, Bangladesh

💼 **Open for:**
• Full-stack development opportunities
• Freelance/Contract work
• Technical consultations
• Collaboration on innovative projects

**Best Time to Connect:**
Response within 24 hours`,

  techjobs: `**TechJobs Platform (ongoing):**

A job portal connecting job seekers and employers.

**Technology:**
• ASP.NET Core Web API, C#, EF Core, SQL Server
• Angular, TypeScript, JWT

**Features:**
• Separate dashboards for Admin, Employer and Job Seeker
• Job posting, applications and profile management
• CV upload, search, filter and pagination
• Clean Architecture with modular REST APIs`,

  pos: `**Point of Sale Work:**

**FTPOS** is a retail system I work on at Fashion Tax Ltd.

**Covers:**
• Sales, purchase, item transfer and return
• Discounts and stock
• Barcode and thermal label printing
• Sales reports and accounting

**Technology:**
• ASP.NET Core 6 MVC, ASP.NET Core Web API, SQL Server, ReportViewer, ZXing`,

  dotnet: `**.NET Experience:**

• ASP.NET Core MVC and Web API
• Entity Framework Core and Dapper
• JWT authentication and Identity Framework
• Swagger for API documentation
• Repository pattern and dependency injection

**Training:**
• 788-hour IsDB-BISEW ESAD-CS programme`,

  database: `**Database Experience:**

**SQL Server:**
• Stored procedures, triggers, views and indexes
• CTEs, aggregations and ranking functions
• Entity Framework Core, Dapper and ADO.NET

**MongoDB:**
• Used in the FishBazaar e-commerce project`
};

export default function AIChat() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const [messages, setMessages] = useState<Message[]>([
    {
      role: "bot",
      text: "👋 **Welcome!** I'm Habibur's portfolio assistant. I can provide detailed information about:\n\n• Technical Skills & Expertise\n• Professional Experience\n• Project Portfolio\n• Contact & Collaboration\n\n**What would you like to know?**"
    }
  ]);

  const getProfessionalResponse = (msg: string): string => {
    const lower = msg.toLowerCase();

    // Specific project: TechJobs
    if (lower.includes("techjobs") || lower.includes("job portal"))
      return responses.techjobs;

    // Specific project: POS
    if (/\bpos\b/.test(lower) || lower.includes("point of sale"))
      return responses.pos;

    // Database
    if (lower.includes("database") || lower.includes("sql") || lower.includes("mongodb"))
      return responses.database;

    // Skills related
    if (lower.includes("skill") || lower.includes("technology") || lower.includes("tech stack"))
      return responses.skills;

    // Projects related
    if (lower.includes("project") || lower.includes("portfolio"))
      return responses.projects;

    // Experience related
    if (lower.includes("experience") || lower.includes("work") || lower.includes("job") || lower.includes("career"))
      return responses.experience;

    // Contact related
    if (lower.includes("contact") || lower.includes("email") || lower.includes("phone") || lower.includes("reach"))
      return responses.contact;

    // .NET Core
    if (lower.includes(".net") || lower.includes("dotnet") || lower.includes("asp.net"))
      return responses.dotnet;

    // Education
    if (lower.includes("education") || lower.includes("degree") || lower.includes("university")) {
      return "**Education Background:**\n\n• **B.Sc. in Fisheries** (2020)\n  Noakhali Science and Technology University\n\n**Professional Training:**\n• Diploma in Enterprise Systems Analysis and Design (C# .NET), IsDB-BISEW IT Scholarship Programme, 788 hours";
    }

    // Default response with better structure
    return `**I can help you with these topics:**\n\n` +
      `🔹 **Skills & Technologies** - Complete tech stack details\n` +
      `🔹 **Projects Portfolio** - Personal & professional projects\n` +
      `🔹 **Work Experience** - Current role & responsibilities\n` +
      `🔹 **Contact Information** - How to reach Habibur\n` +
      `🔹 **TechJobs Platform** - Job portal architecture\n` +
      `🔹 **POS System** - Point of sale technical details\n` +
      `🔹 **.NET Core Expertise** - Framework proficiency\n` +
      `🔹 **Database Experience** - SQL & NoSQL skills\n\n` +
      `**Please ask a specific question from above!**`;
  };

  const scrollRef = useRef<HTMLDivElement>(null);

  // Keep the newest message in view
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, isTyping]);

  const send = async (preset?: string) => {
    const text = (preset ?? input).trim();
    if (!text) return;

    const userMsg: Message = { role: "user", text };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    
    // Show typing indicator
    setIsTyping(true);
    
    // Simulate typing delay for realistic feel
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const botText = getProfessionalResponse(text);
    const botMsg: Message = { role: "bot", text: botText };
    
    setMessages((prev) => [...prev, botMsg]);
    setIsTyping(false);
  };

  const handleChip = (chip: string) => {
    send(chip);
  };

  // Format message text with markdown-style formatting
  const formatMessage = (text: string) => {
    return text.split("\n").map((line, i) => {
      if (line.startsWith("•")) {
        return (
          <div key={i} className="mt-1 flex items-start gap-2">
            <span className="text-accent">•</span>
            <span className="flex-1">{line.substring(1).trim()}</span>
          </div>
        );
      }
      if (line.startsWith("**") && line.endsWith("**")) {
        return (
          <div key={i} className="mb-1 mt-2 font-semibold text-ink">
            {line.replace(/\*\*/g, "")}
          </div>
        );
      }
      if (line.trim() === "") return <div key={i} className="h-2" />;
      return (
        <div key={i} className="mb-1">
          {line.replace(/\*\*/g, "")}
        </div>
      );
    });
  };

  return (
    <>
      {/* Floating Button */}
      <motion.button
        onClick={() => setOpen(!open)}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.6, duration: 0.4 }}
        aria-label={open ? "Close assistant" : "Open assistant"}
        aria-expanded={open}
        className="grad-bg fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full px-4 py-3 text-white shadow-[0_12px_28px_-10px_var(--grape)] transition-transform hover:-translate-y-0.5 sm:px-5"
      >
        {open ? <X size={18} /> : <MessageCircle size={18} />}
        <span className="text-sm font-semibold">{open ? "Close" : "Ask about me"}</span>
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            style={{ transformOrigin: "bottom right" }}
            className="fixed bottom-20 right-5 z-50 flex w-[420px] max-w-[calc(100vw-2.5rem)] flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_24px_60px_-20px_rgb(15_23_42/0.45)]"
          >
            {/* Header */}
            <div className="relative flex items-center justify-between border-b border-line px-5 py-4">
              <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-sky via-grape to-coral" />
              <div className="flex items-center gap-3">
                <span className="grad-bg grid h-9 w-9 place-items-center rounded-full text-[12px] font-extrabold text-white">
                  HR
                </span>
                <div>
                  <h2 className="text-[15px] font-bold text-ink">Habibur’s assistant</h2>
                  <p className="text-xs text-muted">Quick answers about skills, projects and contact</p>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close assistant"
                className="grid h-8 w-8 place-items-center rounded-full text-muted transition-colors hover:bg-surface-2 hover:text-ink"
              >
                <X size={17} />
              </button>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="h-[min(380px,55vh)] space-y-3 overflow-y-auto bg-bg p-4">
              {messages.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                      m.role === "user"
                        ? "grad-bg rounded-br-md text-white"
                        : "rounded-bl-md border border-line bg-surface text-ink/85"
                    }`}
                  >
                    {m.role === "bot" ? formatMessage(m.text) : m.text}
                  </div>
                </motion.div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="flex gap-1 rounded-2xl rounded-bl-md border border-line bg-surface px-3.5 py-3">
                    {[0, 150, 300].map((d) => (
                      <span key={d} className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted" style={{ animationDelay: `${d}ms` }} />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Quick Chips */}
            <div className="flex gap-2 overflow-x-auto border-t border-line bg-bg px-4 py-2.5">
              {suggestions.map((s) => (
                <button
                  key={s}
                  onClick={() => handleChip(s)}
                  className="whitespace-nowrap rounded-full border border-line bg-surface px-3 py-1.5 text-xs font-medium text-ink/80 transition-colors hover:border-accent hover:text-accent"
                >
                  {s}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className="flex items-center gap-2 border-t border-line p-3">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && send()}
                placeholder="Ask about skills, projects, experience"
                aria-label="Your question"
                className="flex-1 rounded-lg border border-line bg-bg px-3.5 py-2.5 text-sm text-ink outline-none placeholder:text-muted/70 focus:border-accent"
              />
              <button
                onClick={() => send()}
                disabled={!input.trim()}
                aria-label="Send"
                className="grad-bg grid h-10 w-10 place-items-center rounded-lg text-white transition-transform hover:scale-105 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Send size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
