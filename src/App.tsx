import { useApiObject } from "./use-queries";

const App = ()=>{
  const {data,loading,error} = useApiObject();

  if(loading) return <p>Loading...</p>;
  if(error) return <p>{error}</p>;
  if(!data) return <p>No data found</p>;

  return (
    <div style={{ padding: "2rem", fontFamily: "Arial" }}>
      <h1>API Data</h1>
      <p><strong>ID:</strong> {data.id}</p>
      <p><strong>Name:</strong> {data.name}</p>
      <h2>Details:</h2>
        <ul>
          {Object.entries(data.data).map(([key, value]) => (
            <li key={key}>
              <strong>{key}:</strong> {value}
            </li>
          ))}
        </ul>
    </div>
  );
}
export default App;