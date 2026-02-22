import { useState } from "react";
import ChatbotIcon from "./components/ChabotIcon";
import ChatForm from "./components/ChatForm";
import ChatMessage from "./components/ChatMessage";

const App = () => {
  const [chatHistory,setChatHistory]=useState([]);

  const generateBotResponse= async(history)=>{
    const updateHistory=(text)=>[
      setChatHistory(prev=>[...prev.filter(msg=>msg.text!=="Thinking..."), {role:
        "model",text
      }])
    ]
history=history.map(({role,text})=>({role,parts:[{text}]}))

    const requestOptions={
      method: "POST",
      headers: {"Content-Type":"application/json"},
      body:JSON.stringify({contents: history})
    }
    try{
      const response = await fetch(import.meta.env.VITE_API_URL, requestOptions );
      const data=await response.json();
      if (!response.ok) {
  throw new Error(data.message || "Something went wrong!");
}

      const apiResponse=data.candidates[0].content.parts[0].text.replace(/\*\*(.*?)\*\*/g,"$1").trim();

      updateHistory(apiResponse);
    }catch(error){
        console.log(error);
    }
  }
  return (
    <div className="container">
      <div className="chatbot-popup">
        <div className="chat-header">
          <div className="header-info">
            <ChatbotIcon />
            <h2 className="logo-text">Chatbot</h2>
          </div>
          <button className="material-symbols-rounded">
            keyboard_arrow_down
          </button>
        </div>


        <div className="chat-body">
          <div className="message bot-message">
            <ChatbotIcon />
            <p className="message-text">
              Hey There!!! Lorem, ipsum dolor sit amet consectetur adipisicing elit. Vero minima nesciunt debitis laudantium tenetur reprehenderit eveniet fugit odit? Sint, rem!
            </p>
          </div>

          {chatHistory.map((chat,index)=>(
              <ChatMessage key={index} chat={chat} />
          ))}
          
        </div>

        <div className="chat-footer">
         <ChatForm chatHistory={chatHistory} setChatHistory={setChatHistory} generateBotResponse={generateBotResponse}/>
        </div>
      </div>
    </div>

  );
};

export default App;