import { useState, useEffect } from "react";
import axios from "axios";

type ApiObject = {
    userId:number;
    id: number;
    title:string;
    completed:boolean;
}

const useApiObject = ()=>{
    const[users, setUsers] = useState<ApiObject[]>([]);
    const [loading, setLoading] =useState(true);
    const [error,setError] = useState<string |null>(null);

    useEffect(()=>{
        const fetchData = async()=>{
            try{
                const fetchData = await axios.get<ApiObject[]>('https://jsonplaceholder.typicode.com/todos');
                setUsers(fetchData.data);
            }catch(err){
                setError('Failed');
                console.error(err);
            }finally{
                setLoading(false);
            }
        }
        fetchData();
    },[])
    return {users,loading,error};
}

const Todo = ()=>{
    const {users,loading,error} = useApiObject();

    if(loading) return <p>Loading...</p>;
    if(error) return <p>{error}</p>;
    if(!users) return <p>No users</p>;

    return(
        <>
            <ul>
            {users.slice(0,10).map((user)=>(
                <li key={user.userId}>
                    <p>UserId:{user.userId}</p>
                    <p>Id:{user.id}</p>
                    <p>title:{user.title}</p>
                    <p>Completed:{user.completed ?"yes":"no"}</p>
                </li>
            ))}
            </ul>        
        </>
    )
}
export default Todo