"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ModeToggle } from "@/components/nav/mode-toggle";
import { SignInButton, SignedIn, SignedOut, UserButton } from "@clerk/nextjs";
import { useUser } from "@clerk/nextjs";
import { Toaster } from "react-hot-toast";
import { useChat } from "@/context/chat";
import { 
  Menu, 
  X, 
  ChevronDown, 
  FileText, 
  Mail, 
  Briefcase, 
  Calendar, 
  User2, 
  Brain,
  MessageSquare
} from "lucide-react";
import MobileNav from "./mobile-nav";

export default function TopNav() {
  // State and hooks
  const { isSignedIn, user } = useUser();
  const { openChat } = useChat();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll effect for navbar
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Check if link is active
  const isActive = (path) => {
    return pathname === path || pathname.startsWith(`${path}/`);
  };

  // Navigation items grouped by category
  const navItems = [
    {
      title: "Documents",
      icon: <FileText className="w-4 h-4 mr-1" />,
      items: [
        {
          label: "Resumes",
          items: [
            { href: "/resume/create", label: "Create New Resume" },
            isSignedIn && { href: "/dashboard/resume", label: "Manage Resumes" }
          ].filter(Boolean)
        },
        {
          label: "Cover Letters",
          items: [
            { href: "/cover-letter/create", label: "Create New Cover Letter" },
            isSignedIn && { href: "/dashboard/cover-letter", label: "Manage Cover Letters" }
          ].filter(Boolean)
        },
      ]
    },
    {
      title: "Networking",
      icon: <Mail className="w-4 h-4 mr-1" />,
      items: [
        { href: "/networking-email/create", label: "Create New Email" },
        isSignedIn && { href: "/dashboard/networking-email", label: "Manage Emails" }
      ].filter(Boolean)
    },
    {
      title: "Jobs",
      icon: <Briefcase className="w-4 h-4 mr-1" />,
      items: [
        { href: "/job-matching", label: "Search Jobs" },
        { onClick: () => openChat('job-matching'), label: "Get Matching Advice" },
        isSignedIn && { href: "/dashboard/applications", label: "Application Tracker" }
      ].filter(Boolean)
    },
    {
      title: "AI Tools",
      icon: <Brain className="w-4 h-4 mr-1" />,
      items: [
        { onClick: () => openChat('interview'), label: "AI Interview Helper" },
        { onClick: () => openChat('career'), label: "AI Career Advisor" }
      ]
    }
  ];

  return (
    <>
      <nav className={`top-nav sticky top-0 z-50 w-full backdrop-blur border-b ${
        scrolled ? "bg-background/95 shadow-sm" : "bg-background/50"
      } transition-all duration-200`}>
        <div className="container mx-auto flex justify-between items-center p-3">
          {/* Logo & Brand */}
          <div className="flex items-center gap-2">
            <Link href="/" aria-label="Home page" className="flex items-center">
              <Image
                src="/logo.png"
                alt="Application logo"
                width={48}
                height={48}
                className="rounded-full hover:scale-105 transition-transform"
                priority
              />
              <span
                className="hidden md:block ml-2.5 text-2xl font-bold"
              >
                Portfolio Maker
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((category) => (
              <div key={category.title} className="relative group">
                <button 
                  className="flex items-center px-3 py-2 rounded-md text-base font-medium transition-colors
                    hover:bg-accent"
                >
                  {category.icon}
                  <span>{category.title}</span>
                  <ChevronDown className="w-4 h-4 ml-1 opacity-50" />
                </button>
                
                <div className="hidden group-hover:block group-focus-within:block absolute top-full left-0 min-w-[220px] bg-background border border-border rounded-md shadow-lg p-2 z-50">
                  {category.items.map((item, idx) => {
                    // Check if this is a sub-category with its own items
                    if (item.items) {
                      return (
                        <div key={idx} className="py-1">
                          <div className="text-sm font-medium text-muted-foreground px-3 py-1">{item.label}</div>
                          <div className="flex flex-col gap-1">
                            {item.items.map((subItem, subIdx) => (
                              subItem.href ? (
                                <Link 
                                  key={subIdx} 
                                  href={subItem.href} 
                                  className={`text-sm px-3 py-1.5 rounded-sm hover:bg-accent hover:text-accent-foreground ${
                                    isActive(subItem.href) ? "bg-accent/50 text-accent-foreground" : ""
                                  }`}
                                >
                                  {subItem.label}
                                </Link>
                              ) : (
                                <button 
                                  key={subIdx} 
                                  onClick={subItem.onClick} 
                                  className="text-sm text-left px-3 py-1.5 rounded-sm hover:bg-accent hover:text-accent-foreground"
                                >
                                  {subItem.label}
                                </button>
                              )
                            ))}
                          </div>
                          {idx < category.items.length - 1 && <div className="border-t border-border my-1"></div>}
                        </div>
                      );
                    } 
                    
                    // Regular item with href or onClick
                    return item.href ? (
                      <Link 
                        key={idx} 
                        href={item.href} 
                        className={`block text-sm px-3 py-2 rounded-sm hover:bg-accent hover:text-accent-foreground ${
                          isActive(item.href) ? "bg-accent/50 text-accent-foreground" : ""
                        }`}
                      >
                        {item.label}
                      </Link>
                    ) : (
                      <button 
                        key={idx} 
                        onClick={item.onClick} 
                        className="w-full text-left text-sm px-3 py-2 rounded-sm hover:bg-accent hover:text-accent-foreground"
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Right Side Controls */}
          <div className="flex items-center gap-2">
            {isSignedIn && (
              <Link 
                href="/dashboard" 
                className={`hidden sm:flex items-center px-3 py-2 rounded-md text-base font-medium transition-colors 
                  hover:bg-accent ${isActive('/dashboard') ? 'bg-accent/20' : ''}`}
              >
                <User2 className="w-4 h-4 mr-1.5" />
                Dashboard
              </Link>
            )}

            <button 
              onClick={() => openChat('general')} 
              className="flex items-center px-2 py-2 rounded-md text-sm font-medium transition-colors hover:bg-accent"
              aria-label="Chat with AI assistant"
            >
              <MessageSquare className="w-5 h-5" />
            </button>

            <ModeToggle className="rounded-md" />

            <SignedOut>
              <SignInButton mode="modal">
                <button className="px-3 py-2 text-base font-medium bg-primary text-primary-foreground hover:bg-primary/90 rounded-md transition-colors">
                  Sign in
                </button>
              </SignInButton>
            </SignedOut>

            <SignedIn>
              <UserButton 
                afterSignOutUrl="/"
                appearance={{
                  elements: {
                    userButtonAvatarBox: "w-9 h-9"
                  }
                }}
              />
            </SignedIn>

            {/* Mobile menu button */}
            <button 
              className="md:hidden p-2 rounded-md hover:bg-accent" 
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open mobile menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <MobileNav 
        isOpen={mobileMenuOpen} 
        onClose={() => setMobileMenuOpen(false)} 
        navItems={navItems}
        isSignedIn={isSignedIn}
        pathname={pathname}
        user={user}
      />

      <Toaster />
    </>
  );
}
