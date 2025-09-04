import axios from "axios"

function DemoPage () {

  const callAPi = async () => {
    const firebaseResponse = await axios.post("/api/call-firebase")
    console.log(firebaseResponse);
    
  }

  return (
    <div>
      <h1>Demo Page</h1>
      <button className="border p-3 rounded" onClick={callAPi}>Call Api</button>
    </div>
  )
}

export default DemoPage