"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

interface AuthContextType {
  isAuthenticated: boolean;
  signIn: (email: string) => Promise<void>;
  signOut: () => void;
  userEmail: string | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // On mount, check if there's a stored auth session (mock)
    const storedAuth = localStorage.getItem("soja_auth");
    if (storedAuth) {
      try {
        const parsed = JSON.parse(storedAuth);
        setIsAuthenticated(parsed.isAuthenticated);
        setUserEmail(parsed.email);
      } catch (e) {
        console.error("Failed to parse auth state");
      }
    }
  }, []);

  const signIn = async (email: string) => {
    // Artificial delay to mock a real authentication request
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        setIsAuthenticated(true);
        setUserEmail(email);
        localStorage.setItem("soja_auth", JSON.stringify({ isAuthenticated: true, email }));
        resolve();
      }, 800);
    });
  };

  const signOut = () => {
    setIsAuthenticated(false);
    setUserEmail(null);
    localStorage.removeItem("soja_auth");
  };

  // To prevent hydration mismatch, we can just return the provider with default state initially
  // The state will update in useEffect.

  return (
    <AuthContext.Provider value={{ isAuthenticated, signIn, signOut, userEmail }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
