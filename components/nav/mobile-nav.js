"use client";
import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { SignInButton, SignedOut, SignedIn } from "@clerk/nextjs";
import { X, ChevronRight, ChevronDown } from "lucide-react";
import { ModeToggle } from "./mode-toggle";

export default function MobileNav({ 
  isOpen, 
  onClose, 
  navItems, 
  isSignedIn, 
  pathname, 
  user 
}) {
  const [openSections, setOpenSections] = useState([]);

  const isActive = (path) => {
    return pathname === path || pathname.startsWith(`${path}/`);
  };

  const toggleSection = (index) => {
    setOpenSections(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm" role="dialog" aria-modal="true">
      <div className="fixed inset-y-0 right-0 w-full max-w-sm bg-background shadow-lg flex flex-col h-full">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <Link href="/" className="flex items-center" onClick={onClose}>
            <Image 
              src="/logo.png" 
              alt="Portfolio Maker Logo" 
              width={40}
              height={40}
              className="rounded-full"
            />
            <span className="ml-2.5 text-xl font-semibold">
              Portfolio Maker
            </span>
          </Link>
          <button 
            className="p-2 rounded-full hover:bg-accent"
            onClick={onClose}
            aria-label="Close menu"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Nav Content */}
        <div className="flex-1 overflow-y-auto p-4">
          {/* User Info - if signed in */}
          {isSignedIn && (
            <div className="mb-6 p-3 bg-accent/10 rounded-lg">
              <div className="flex items-center gap-3 mb-2">
                {user?.imageUrl && (
                  <Image
                    src={user.imageUrl}
                    alt="User profile"
                    width={46}
                    height={46}
                    className="rounded-full border-2 border-primary"
                  />
                )}
                <div>
                  <p className="font-medium text-base">{user?.fullName}</p>
                  <p className="text-sm text-muted-foreground">{user?.emailAddresses[0].emailAddress}</p>
                </div>
              </div>
              <Link 
                href="/dashboard" 
                className={`flex items-center justify-between w-full p-2.5 text-base rounded-md transition-colors ${
                  isActive('/dashboard') ? 'bg-accent text-accent-foreground' : 'hover:bg-accent/50'
                }`}
                onClick={onClose}
              >
                <span>Your Dashboard</span>
                <ChevronRight className="w-5 h-5" />
              </Link>
            </div>
          )}

          {/* Main Navigation */}
          <nav className="space-y-1">
            {navItems.map((category, idx) => {
              const isExpanded = openSections.includes(idx);
              
              return (
                <div key={idx} className="border-b border-border last:border-b-0 py-2">
                  <button
                    className="flex items-center justify-between w-full p-3.5 rounded-md hover:bg-accent transition-colors"
                    onClick={() => toggleSection(idx)}
                    aria-expanded={isExpanded}
                  >
                    <div className="flex items-center">
                      {React.cloneElement(category.icon, { className: 'w-5 h-5 mr-2' })}
                      <span className="font-medium text-lg">{category.title}</span>
                    </div>
                    <ChevronDown 
                      className={`w-5 h-5 transition-transform ${isExpanded ? "transform rotate-180" : ""}`} 
                    />
                  </button>
                  
                  {isExpanded && (
                    <div className="mt-1 ml-3 pl-3 border-l border-border">
                      {category.items.map((item, subIdx) => {
                        // Handle sub-category with nested items
                        if (item.items) {
                          return (
                            <div key={subIdx} className="mb-2">
                              <div className="text-sm font-medium text-muted-foreground px-2 py-1.5 mt-2">
                                {item.label}
                              </div>
                              <div className="space-y-1">
                                {item.items.map((subItem, childIdx) => (
                                  subItem.href ? (
                                    <Link 
                                      key={childIdx} 
                                      href={subItem.href} 
                                      className={`flex items-center px-3 py-2.5 text-base rounded-md transition-colors ${
                                        isActive(subItem.href) ? "bg-accent text-accent-foreground" : "hover:bg-accent"
                                      }`}
                                      onClick={onClose}
                                    >
                                      {subItem.label}
                                    </Link>
                                  ) : (
                                    <button 
                                      key={childIdx} 
                                      onClick={() => { 
                                        subItem.onClick();
                                        onClose(); 
                                      }} 
                                      className="flex items-center w-full text-left px-3 py-2.5 text-base rounded-md hover:bg-accent transition-colors"
                                    >
                                      {subItem.label}
                                    </button>
                                  )
                                ))}
                              </div>
                            </div>
                          );
                        }
                      
                        // Regular menu item
                        return item.href ? (
                          <Link 
                            key={subIdx} 
                            href={item.href} 
                            className={`flex items-center px-3 py-2.5 text-base rounded-md transition-colors ${
                              isActive(item.href) ? "bg-accent text-accent-foreground" : "hover:bg-accent"
                            }`}
                            onClick={onClose}
                          >
                            {item.label}
                          </Link>
                        ) : (
                          <button 
                            key={subIdx} 
                            onClick={() => {
                              item.onClick();
                              onClose();
                            }} 
                            className="flex items-center w-full text-left px-3 py-2.5 text-base rounded-md hover:bg-accent transition-colors"
                          >
                            {item.label}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
        </div>

        {/* Footer */}
        <div className="p-4 border-t mt-auto">
          <div className="flex items-center justify-between">
            <SignedOut>
              <SignInButton mode="modal" className="w-full">
                <button className="w-full py-2.5 px-3 bg-primary text-primary-foreground rounded-md text-base font-medium hover:bg-primary/90 transition-colors">
                  Sign In
                </button>
              </SignInButton>
            </SignedOut>
            <SignedIn>
              <Link 
                href="/"
                className="text-base text-muted-foreground hover:underline"
                onClick={onClose}
              >
                Home
              </Link>
            </SignedIn>
            
            <div className="flex items-center">
              <ModeToggle size="lg" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
