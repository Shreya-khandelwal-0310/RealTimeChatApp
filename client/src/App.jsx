import { useEffect, useState } from "react";
import { socket } from "./socket";

function App() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  const sendMessage = () => {
    if (message.trim() === "") return;

    socket.emit("send_message", message);

    setMessage("");
  };

  useEffect(() => {
    socket.on("receive_message", (data) => {
      setMessages((prev) => [...prev, data]);
    });

    return () => {
      socket.off("receive_message");
    };
  }, []);

  return (
    <div className="bg-gray-900 h-screen flex items-center justify-center">

      <div className="bg-gray-800 w-[400px] h-[600px] rounded-xl shadow-2xl flex flex-col">

        <div className="bg-green-600 text-white text-xl font-bold p-4 rounded-t-xl">
          Real Time Chat
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">

          {messages.map((msg, index) => (
            <div
              key={index}
              className="bg-green-500 text-white p-3 rounded-lg w-fit max-w-[80%]"
            >
              {msg}
            </div>
          ))}

        </div>

        <div className="p-4 flex gap-2">

          <input
            type="text"
            placeholder="Type message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="flex-1 p-3 rounded-lg outline-none"
          />

          <button
            onClick={sendMessage}
            className="bg-green-600 hover:bg-green-700 text-white px-5 rounded-lg"
          >
            Send
          </button>

        </div>

      </div>

    </div>
  );
}

export default App;