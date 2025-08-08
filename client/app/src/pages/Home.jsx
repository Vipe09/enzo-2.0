import React from 'react';
import '../styles/home.css';
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="h-screen flex flex-col items-center justify-center bg-neutral-900 text-white">
      <h1 className="text-4xl font-bold mb-4">Ciao, sono Enzo</h1>
      <p className="mb-8 text-center">Il tuo assistente personale intelligente</p>
      <button
        className="bg-blue-500 hover:bg-blue-600 px-6 py-2 rounded-xl text-lg"
        onClick={() => navigate("/chat")}
      >
        Inizia
      </button>
    </div>
  );
}

