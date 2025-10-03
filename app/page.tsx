'use client'
import React, { useState } from "react";
import { WalletButton } from "@vechain/dapp-kit-react";

const App: React.FC = () => {
  // State variables
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [entryIndex, setEntryIndex] = useState("");

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gray-800 space-y-8">
      <h1 className="text-3xl font-bold">Guestbook Frontend</h1>
      <WalletButton/>
      {/* Sign Guestbook */}
      <div className="p-4 bg-black rounded-xl shadow-md w-full max-w-md space-y-3">
        <h2 className="text-xl font-semibold">Sign Guestbook</h2>
        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-2 border rounded"
        />
        <textarea
          placeholder="Your Message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full p-2 border rounded"
        />
        <button className="w-full p-2 bg-green-500 text-white rounded hover:bg-green-600">
          Sign Guestbook
        </button>
      </div>

      {/* Get Total Entries */}
      <div className="p-4 bg-black rounded-xl shadow-md w-full max-w-md space-y-3">
        <h2 className="text-xl font-semibold">Total Entries</h2>
        <button className="w-full p-2 bg-blue-500 text-white rounded hover:bg-blue-600">
          Get Total Entries
        </button>
      </div>

      {/* Get Entry by Index */}
      <div className="p-4 bg-black rounded-xl shadow-md w-full max-w-md space-y-3">
        <h2 className="text-xl font-semibold">Get Entry by Index</h2>
        <input
          type="number"
          placeholder="Entry Index"
          value={entryIndex}
          onChange={(e) => setEntryIndex(e.target.value)}
          className="w-full p-2 border rounded"
        />
        <button className="w-full p-2 bg-purple-500 text-white rounded hover:bg-purple-600">
          Get Entry
        </button>
      </div>
    </div>
  );
};

export default App;
