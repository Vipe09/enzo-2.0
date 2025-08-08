import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Chat from "./pages/Chat";
import { useEffect, useState } from "react";

function App() {
  const [backendMsg, setBackendMsg] = useState("");

  useEffect(() => {
    fetch("/api/memoria")
      .then(res => res.json())
      .then(data => setBackendMsg(data.messaggio))
      .catch(err => console.error(err));
  }, []);

  return (
    <Router>
      <p>Risposta dal backend: {backendMsg}</p>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/chat" element={<Chat />} />
      </Routes>
    </Router>
  );
}

export default App;