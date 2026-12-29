import { createContext, useContext, useEffect, useState, type PropsWithChildren } from 'react';
import { translations, type Language } from './content';
const LanguageContext = createContext<{language:Language; setLanguage:(l:Language)=>void}>({language:'en',setLanguage:()=>{}});
export function LanguageProvider({children}:PropsWithChildren){const [language,setLanguage]=useState<Language>(()=>{const stored=localStorage.getItem('route86-language');return stored==='mk'||stored==='sr'?stored:'en'});useEffect(()=>{document.documentElement.lang=language;localStorage.setItem('route86-language',language)},[language]);return <LanguageContext.Provider value={{language,setLanguage}}>{children}</LanguageContext.Provider>}
export function useLanguage(){const state=useContext(LanguageContext);return {...state,t:translations[state.language]}}
