import {createContext,useContext,useMemo,useCallback} from 'react'
import {useLocalStorage} from '../hooks/useLocalStorage'
const ShopContext=createContext(null)
export function ShopProvider({children}){const [user,setStoredUser]=useLocalStorage('seoulTableUser',null);const [theme,setTheme]=useLocalStorage('seoulTheme','light');const [favorites,setFavorites]=useLocalStorage('seoulFavorites',[]);const setUser=useCallback(u=>setStoredUser(u?{fullName:u.fullName,email:u.email}:null),[setStoredUser]);const toggleFavorite=useCallback(id=>setFavorites(old=>old.includes(id)?old.filter(x=>x!==id):[...old,id]),[setFavorites]);const value=useMemo(()=>({user,setUser,theme,setTheme,favorites,toggleFavorite}),[user,setUser,theme,setTheme,favorites,toggleFavorite]);return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>}
export const useShop=()=>useContext(ShopContext)
