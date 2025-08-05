import { useState, useEffect } from "react";
import axios from "axios";
import "./Styles/Chatbot.css";

function Chatbot() {
    const [isChatOpen, setIsChatOpen] = useState(false);
    const [chatMessage, setChatMessage] = useState("");
    const [chatResponses, setChatResponses] = useState([]);

    const toggleChat = () => {
        setIsChatOpen(!isChatOpen);
    };

    const handleChatSubmit = async (e) => {
        e.preventDefault();
        if (!chatMessage) return;

        const newResponses = [...chatResponses, { sender: "You", text: chatMessage }];
        setChatResponses(newResponses);
        setChatMessage("");

        try {
            const response = await axios.post("http://localhost:3000/invoke-agent", { query: chatMessage });
            setChatResponses(prev => [...prev, { sender: "Bot", text: response.data.results }]);
        } catch (error) {
            setChatResponses(prev => [...prev, { sender: "Bot", text: "Error: Could not get response" }]);
            console.error(error);
        }
    };

    return (
        <>
            <button onClick={toggleChat} className="chat-toggle-button">
                {isChatOpen ? "Close Chat" : "Open Chat"}
            </button>

            {isChatOpen && (
                <div className="chat-container">
                    <div className="chat-messages">
                        {chatResponses.map((msg, index) => (
                            <div key={index} className={`chat-message ${msg.sender === "You" ? "user-message" : "bot-message"}`}>
                                <strong>{msg.sender}: </strong>{msg.text}
                            </div>
                        ))}
                    </div>
                    <form onSubmit={handleChatSubmit} className="chat-input">
                        <input
                            type="text"
                            value={chatMessage}
                            onChange={(e) => setChatMessage(e.target.value)}
                            placeholder="Type your message..."
                        />
                        <button type="submit">Send</button>
                    </form>
                </div>
            )}
        </>
    );
}

export default Chatbot;