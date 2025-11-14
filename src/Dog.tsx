import { useState } from "react";
import axios from "axios";

const API_KEY = "live_IM5ePLhS9HER9PQeQFvMsvcHjultL10A2K2WCiidL6SJbkKPUUDYOS8Sd8h9niDp";
type DogProps = {
    id:string;
    url:string;
    width:number;
    height:number;
}

const DogComponent = ()=>{
    const[dogs, setDog] = useState<DogProps[]>([]);
    const[loading,setLoading] = useState(false);

    const fetchDog= async()=>{
        setLoading(true);
        try{
            const {data} = await axios.get<DogProps[]>("https://api.thedogapi.com/v1/images/search?limit=6",
            {
                headers: {
                "x-api-key": API_KEY,
                },
            })
            setDog(data);
        }catch(error){
            console.error("Error fetching dog",error);
        }finally{
            setLoading(false);
        }
    }

    return(
        <>
            <div className="text-center mt-10 p-4">
                <h1 className="text-2xl font-bold mb-4">🐶 Random Dog Gallery</h1>

                <button onClick={fetchDog} className="bg-blue-400 hover:bg-blue-500 rounded shadow-2xl text-white px-4 py-2">
                {loading ?"Loading...":"Dog"}   
                </button>    
                {dogs.length > 0 && (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-6">
                    {dogs.map((d) => (
                    <div
                    key={d.id}
                    className="bg-white p-2 rounded-lg shadow-md hover:scale-105 transition-transform"
                    >
                        <img
                            src={d.url}
                            alt="dog"
                            className="rounded-lg w-full h-60 object-cover"
                        />
                        <p className="text-gray-600 mt-2 text-sm">ID: {d.id}</p>
                    </div>
                    ))}
                </div>
                )}

            </div>  
        </>
    )
}

export default DogComponent
