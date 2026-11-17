import {createContext,useContext,useEffect,useMemo,useState,type ReactNode} from 'react';
type Theme='dark'|'light';const C=createContext<{theme:Theme;toggle:()=>void}>({theme:'light',toggle:()=>{}});
export function ThemeProvider({children}:{children:ReactNode}){const [theme,setTheme]=useState<Theme>(()=>(localStorage.getItem('academic-theme') as Theme)||'light');useEffect(()=>{document.documentElement.dataset.theme=theme;localStorage.setItem('academic-theme',theme)},[theme]);const value=useMemo(()=>({theme,toggle:()=>setTheme(t=>t==='dark'?'light':'dark')}),[theme]);return <C.Provider value={value}>{children}</C.Provider>}
export const useTheme=()=>useContext(C);
