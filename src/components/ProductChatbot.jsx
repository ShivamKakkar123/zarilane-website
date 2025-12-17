import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Component for a simple loading/typing indicator
const TypingIndicator = () => (
    <motion.div
        className="ai-message typing-indicator"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
    >
        <div className="dot"></div>
        <div className="dot"></div>
        <div className="dot"></div>
    </motion.div>
);

const ProductChatbot = ({ product }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    
    const messagesEndRef = useRef(null);
    const currentProduct = product || { name: "Jewellery Product" };

    // Set initial greeting message once product is loaded
    useEffect(() => {
        setMessages([
             { sender: 'AI', text: `Hi there! I'm your dedicated assistant for the **${currentProduct.name}**. Ask me about material, care, stock, or styling!` }
        ]);
    }, [currentProduct.name]); 

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping]);

    /**
     * UPDATED: This function now has more robust error handling
     * to give you clearer messages when the API fails.
     */
    const handleSend = async (e) => {
        e.preventDefault();
        if (input.trim() === '') return;

        const userQuery = input.trim();
        const newUserMessage = { sender: 'User', text: userQuery };
        
        setMessages(prev => [...prev, newUserMessage]);
        setInput('');
        setIsTyping(true);

        let aiResponseText = "";

        try {
            // Call our secure backend API
       const response = await fetch('https://supabase.com/dashboard/project/adivoyhhwqevflxmtene/functions', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    query: userQuery,
                    productName: currentProduct.name
                }),
            });

            // Check if the response is not OK (e.g., 500, 404, 401)
            if (!response.ok) {
                let errorMessage = `Server error (status: ${response.status}).`;
                try {
                    // Try to parse the error response as JSON (as our API *should* send)
                    const errorData = await response.json();
                    errorMessage = errorData.error || "An unknown server error occurred.";
                } catch (jsonError) {
                    // If JSON parsing fails, it's probably an HTML error page.
                    console.error("Failed to parse API error as JSON. Server response was likely not JSON.");
                    // We'll stick with the simple status error message.
                }
                // Throw the error to be caught by the outer catch block
                throw new Error(errorMessage);
            }

            // If response IS ok (200), try to parse the body
            const data = await response.json();
            
            if (!data.reply) {
                // The API returned 200 OK but didn't include a 'reply'
                console.error("API response missing 'reply' field:", data);
                throw new Error("I received an empty response. Please try rephrasing.");
            }
            
            aiResponseText = data.reply;

        } catch (error) {
            console.error("Failed to send message:", error);
            // This error.message will now be more specific and helpful
            aiResponseText = error.message || "I'm sorry, I'm unable to respond right now. Please try again later.";
        }
        
        // Simulate a small delay for a more natural feel
        setTimeout(() => {
            setMessages(prev => [...prev, { sender: 'AI', text: aiResponseText }]);
            setIsTyping(false);
        }, 800 + Math.random() * 500); 
    };

    return (
        <>
            {/* Floating Action Button (FAB) */}
            <motion.button
                className={`ai-chat-fab ${isOpen ? 'is-open' : ''}`}
                onClick={() => setIsOpen(!isOpen)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                aria-label={isOpen ? 'Close AI Chat' : 'Ask AI Assistant'}
                aria-expanded={isOpen}
            >
                <span className="fab-content">
                    {isOpen ? (
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    ) : (
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M21 15V4C21 3.46957 20.7893 2.96086 20.4142 2.58579C20.0391 2.21071 19.5304 2 19 2H5C4.46957 2 3.96086 2.21071 3.58579 2.58579C3.21071 2.96086 3 3.46957 3 4V18L6 15H19C19.5304 15 20.0391 14.7893 20.4142 14.4142C20.7893 14.0391 21 13.5304 21 13V15ZM10 9H14M10 12H14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    )}
                </span>
                
                {!isOpen && (
                    <motion.div
                        className="ai-tooltip"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.2 }}
                    >
                        Ask AI
                    </motion.div>
                )}
            </motion.button>

            {/* Chat Window */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        className="ai-chat-window"
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                    >
                        <div className="chat-header">
                            <span className="ai-status-dot"></span>
                            <span className="ai-name">ZariLane AI Assistant</span>
                            <button className="close-btn" onClick={() => setIsOpen(false)} aria-label="Close chat window">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                            </button>
                        </div>

                        <div className="chat-messages-container">
                            {messages.map((message, index) => (
                                <motion.div
                                    key={index}
                                    className={`message-bubble ${message.sender.toLowerCase()}`}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.2, delay: index * 0.05 }}
                                >
                                    {/* This regex correctly handles markdown **bold** from the AI */}
                                    <p dangerouslySetInnerHTML={{ __html: message.text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                                </motion.div>
                            ))}
                            {isTyping && <TypingIndicator />}
                            <div ref={messagesEndRef} />
                        </div>

                        <form className="chat-input-form" onSubmit={handleSend}>
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder={`Ask about the ${currentProduct.name}...`}
                                disabled={isTyping}
                                aria-label="Chat message input"
                            />
                            <motion.button
                                type="submit"
                                disabled={input.trim() === '' || isTyping}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                aria-label="Send message"
                            >
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                            </motion.button>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default ProductChatbot;