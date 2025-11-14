import { useState, useEffect } from "react";
import {get} from './Fetcher';
import type { ApiObject } from "./types";

export const useApiObject = ()=>{
    const [data, setData] = useState<ApiObject |null>(null);
    const[loading, setLoading] = useState(true);
    const [error, setError] = useState<string|null>(null);

    useEffect(()=>{
        const fetchData = async()=>{
            try{
                const fetchData = await get<ApiObject>('https://api.restful-api.dev/objects/7');
                setData(fetchData);
            }catch(err){
                setError('Failed to fetch data');
                console.error(err);
            }finally{
                setLoading(false);
            }
        }
        fetchData();
    },[])
    return {data, loading, error};
}
