"use client";
import React, { createContext, useContext, useState, ReactNode } from "react";

export type Language = "en" | "es" | "pt";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  en: {
    "header.title": "TaxChatbot",
    "header.subtitle": "Your Tax Advisor",
    "welcome.title": "What's on the agenda today?",
    "input.placeholder": "Ask anything about taxes...",
    "suggestions.general": "General Tax Questions",
    "suggestions.filing": "Filing Taxes",
    "suggestions.credits": "Tax Credits & Deductions",
    "suggestions.situations": "Specific Situations",
    "suggestions.income_tax": "What is income tax?",
    "suggestions.tax_brackets": "What are tax brackets?",
    "suggestions.filing_status": "Which filing status should I choose?",
    "suggestions.deductions": "How do I claim deductions?",
    "suggestions.child_credit": "What is the Child Tax Credit?",
    "suggestions.mortgage": "How do I claim mortgage interest?",
    "suggestions.how_to_file": "How do I file taxes?",
    "suggestions.tax_refund": "What should I do if I receive tax refund?",
    "error.message": "Sorry, I'm having trouble connecting right now. Please try again later.",
  },
  es: {
    "header.title": "TaxChatbot",
    "header.subtitle": "Tu Asesor Fiscal",
    "welcome.title": "¿Qué hay en la agenda hoy?",
    "input.placeholder": "Pregunta cualquier cosa sobre impuestos...",
    "suggestions.general": "Preguntas Generales de Impuestos",
    "suggestions.filing": "Declaración de Impuestos",
    "suggestions.credits": "Créditos y Deducciones Fiscales",
    "suggestions.situations": "Situaciones Específicas",
    "suggestions.income_tax": "¿Qué es el impuesto sobre la renta?",
    "suggestions.tax_brackets": "¿Cuáles son las escalas fiscales?",
    "suggestions.filing_status": "¿Qué estado civil debo elegir?",
    "suggestions.deductions": "¿Cómo reclamo deducciones?",
    "suggestions.child_credit": "¿Qué es el Crédito por Hijo?",
    "suggestions.mortgage": "¿Cómo reclamo el interés hipotecario?",
    "suggestions.how_to_file": "¿Cómo declaro impuestos?",
    "suggestions.tax_refund": "¿Qué debo hacer si recibo reembolso de impuestos?",
    "error.message": "Lo siento, estoy teniendo problemas para conectar ahora. Por favor, inténtalo más tarde.",
  },
  pt: {
    "header.title": "TaxChatbot",
    "header.subtitle": "Seu Assessor Fiscal",
    "welcome.title": "O que está na agenda hoje?",
    "input.placeholder": "Pergunte qualquer coisa sobre impostos...",
    "suggestions.general": "Perguntas Gerais sobre Impostos",
    "suggestions.filing": "Declaração de Impostos",
    "suggestions.credits": "Créditos e Deduções Fiscais",
    "suggestions.situations": "Situações Específicas",
    "suggestions.income_tax": "O que é imposto de renda?",
    "suggestions.tax_brackets": "Quais são as faixas de imposto?",
    "suggestions.filing_status": "Qual status de declaração devo escolher?",
    "suggestions.deductions": "Como reivindico deduções?",
    "suggestions.child_credit": "O que é o Crédito por Filho?",
    "suggestions.mortgage": "Como reivindico juros hipotecários?",
    "suggestions.how_to_file": "Como declaro impostos?",
    "suggestions.tax_refund": "O que devo fazer se receber reembolso de impostos?",
    "error.message": "Desculpe, estou tendo problemas para conectar agora. Por favor, tente novamente mais tarde.",
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};

interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [language, setLanguage] = useState<Language>("en");

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations[typeof language]] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};
