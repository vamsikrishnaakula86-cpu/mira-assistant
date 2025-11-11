import React, { useState } from "react";
import "./App.css";
import miraImage from "./images/edit.png";

function App() {
  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState("");
  const [chatHistory, setChatHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const OPENAI_API_KEY = process.env.REACT_APP_OPENAI_API_KEY;

  const handleAsk = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setError(null);
    setResponse("");

    try {
      const cleaned = prompt.toLowerCase().replace(/\s+/g, " ").trim();

      // 🎉 Custom Birthday Message
      if (cleaned.includes("saya mira")) {
        let reply = `🎉 **Happy Birthday to my best girl and best friend!** 🎂🍰🧋  
(*Selamat Hari Lahir, Best Girl dan Bestie aku! 🎉🎂🍰🧋*)  

Your presence made me feel **HAPPY**  
(*Bila kau ada, aku rasa happy gila!*)  

Your presence made me feel **IMPORTANT**  
(*Bila kau ada, aku rasa macam penting sangat!*)  

Your presence made me feel **RELAXED**  
(*Bila kau ada, aku rasa rileks habis!*)  

Your presence made me feel **MAN**  
(*Bila kau ada, aku rasa macam Jantan sejati!*)  

Your presence made me feel **LOVED**  
(*Bila kau ada, aku rasa disayangi sepenuh hati!*)  

Your presence made me feel **RESPECTED**  
(*Bila kau ada, aku rasa dihormati!*)  

I cherish every minute I spent with you.  
(*Aku cherish gila setiap saat kita spend sama-sama!*)  

I hope you celebrate many birthdays with people you love around you.  
(*Aku harap kau sambut banyak lagi birthday dengan orang-orang yang kau sayang keliling kau!*)  

Many Many Happy Returns of the Day, **Mira** ❤️  
(*Banyak-banyak Happy Returns of the Day, Aira! Love! ❤️*)`;

        // Convert markdown-like syntax to HTML
        reply = reply
          .replace(/\*\*(.*?)\*\*/g, "<b>$1</b>")
          .replace(/\*(.*?)\*/g, "<i>$1</i>");

        const newChat = { prompt, reply };
        setChatHistory((prev) => [newChat, ...prev]);
        setPrompt("");
        setResponse(reply);
        setLoading(false);
        return;
      }

      // 🧠 Normal OpenAI API request
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
          model: "gpt-3.5-turbo",
          messages: [{ role: "user", content: prompt }],
        }),
      });

      const data = await res.json();
      if (data.error) throw new Error(data.error.message);

      const reply = data.choices[0].message.content.trim();
      const newChat = { prompt, reply };
      setChatHistory((prev) => [newChat, ...prev]);
      setPrompt("");
      setResponse(reply);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setChatHistory([]);
    setResponse("");
    setPrompt("");
    setError(null);
  };

  return (
    <div className="app-container">
      {/* 🧕 Mira Image on LEFT */}
      <div className="mira-image sparkles">
        <img
          src={miraImage}
          alt="Mira Assistant"
          className="glow-image"
          loading="lazy"
          aria-label="Anime assistant Mira wearing hijab"
        />
      </div>

      {/* 💬 Chat Box on RIGHT */}
      <div className="chat-box">
        <h1 className="Mira-assistant">Mira's Assistant</h1>

        <textarea
          placeholder="Type here Aira..."
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
        ></textarea>

        <div className="button-row">
          <button onClick={handleAsk} disabled={loading}>
            {loading ? "Thinking..." : "Ask"}
          </button>
          <button className="clear" onClick={handleClear}>
            Clear
          </button>
        </div>

        {error && <p className="error">⚠️ {error}</p>}

        <div className="chat-history">
          {chatHistory.length === 0 && <p>No chat history yet.</p>}
          {chatHistory.map((chat, index) => (
            <div key={index} className="chat-item">
              <p>
                <strong>You:</strong> {chat.prompt}
              </p>
              <p
                className="ai-reply"
                dangerouslySetInnerHTML={{
                  __html: `<strong>AI:</strong> ${chat.reply}`,
                }}
              />
              <hr />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
