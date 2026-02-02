import React from "react";

export default function App() {
  const [count, setCount] = React.useState<number>(0);
  const [pocState, setPocState] = React.useState("Default pocState")

  React.useEffect(() => {
    remoteListenEvent()
  },[])

  const remoteListenEvent = () => {
    window.addEventListener("REMOTE_LISTEN_EVENT", ((event: CustomEvent<string>) => {
    // window.addEventListener("REMOTE_DISPATCH_EVENT", ((event: CustomEvent<string>) => {
      console.log("This remtoeListenEvent: " + event.detail);
      setPocState(event.detail)
    }) as EventListener);
  }

    const remoteDispatchEvent = () => {
    console.log("remoteDispatchEvent is clicked")
    window.dispatchEvent(new CustomEvent("REMOTE_DISPATCH_EVENT", {detail: pocState}))
  }

  return (
    <div style={{ padding: "10px", border: "1px solid #ccc", marginTop: "10px" }}>
      <h2>Counter: {count}</h2>
      <button onClick={() => setCount(count + 1)}>Increase</button>
      <button onClick={() => setCount(count - 1)}>Decrease</button>
      <div>
        <h1>This section is for MF POC</h1>
        <p>MF state: {pocState}</p>
        <button onClick={()=>{remoteDispatchEvent()}}>Click to send MF CustomEvent</button>
      </div>
    </div>
  );
}
