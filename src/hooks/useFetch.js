import { useState, useEffect } from 'react'
export function useFetch(url) {
 const [data,setData]=useState([]), [loading,setLoading]=useState(true), [error,setError]=useState(''), [attempt,setAttempt]=useState(0)
 useEffect(()=>{const controller=new AbortController(); setLoading(true);setError('');fetch(url,{signal:controller.signal}).then(r=>{if(!r.ok)throw Error('Request failed');return r.json()}).then(setData).catch(e=>{if(e.name!=='AbortError')setError(e.message)}).finally(()=>{if(!controller.signal.aborted)setLoading(false)});return ()=>controller.abort()},[url,attempt])
 return {data,loading,error,retry:()=>setAttempt(n=>n+1)}
}
