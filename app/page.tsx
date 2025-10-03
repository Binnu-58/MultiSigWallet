'use client'
import React, { useState } from "react";
import {WalletButton} from "@vechain/dapp-kit-react"

const App: React.FC = () => {
  // States for inputs
  const [txTo, setTxTo] = useState("");
  const [txValue, setTxValue] = useState("");
  const [txData, setTxData] = useState("");
  const [txId, setTxId] = useState("");
  const [ownerAddress, setOwnerAddress] = useState("");

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gray-800 space-y-8">
      <h1 className="text-3xl font-bold">MultiSig Wallet Frontend</h1>
      <WalletButton />
      {/* Submit Transaction */}
      <div className="p-4 bg-black rounded-xl shadow-md w-full max-w-md space-y-3">
        <h2 className="text-xl font-semibold">Submit Transaction</h2>
        <input
          type="text"
          placeholder="Recipient Address"
          value={txTo}
          onChange={(e) => setTxTo(e.target.value)}
          className="w-full p-2 border rounded"
        />
        <input
          type="number"
          placeholder="Value (ETH)"
          value={txValue}
          onChange={(e) => setTxValue(e.target.value)}
          className="w-full p-2 border rounded"
        />
        <input
          type="text"
          placeholder="Data (optional)"
          value={txData}
          onChange={(e) => setTxData(e.target.value)}
          className="w-full p-2 border rounded"
        />
        <button className="w-full p-2 bg-green-500 text-white rounded hover:bg-green-600">
          Submit Transaction
        </button>
      </div>

      {/* Confirm Transaction */}
      <div className="p-4 bg-black rounded-xl shadow-md w-full max-w-md space-y-3">
        <h2 className="text-xl font-semibold">Confirm Transaction</h2>
        <input
          type="number"
          placeholder="Transaction ID"
          value={txId}
          onChange={(e) => setTxId(e.target.value)}
          className="w-full p-2 border rounded"
        />
        <button className="w-full p-2 bg-blue-500 text-white rounded hover:bg-blue-600">
          Confirm Transaction
        </button>
      </div>

      {/* Execute Transaction */}
      <div className="p-4 bg-black rounded-xl shadow-md w-full max-w-md space-y-3">
        <h2 className="text-xl font-semibold">Execute Transaction</h2>
        <input
          type="number"
          placeholder="Transaction ID"
          value={txId}
          onChange={(e) => setTxId(e.target.value)}
          className="w-full p-2 border rounded"
        />
        <button className="w-full p-2 bg-teal-500 text-white rounded hover:bg-teal-600">
          Execute Transaction
        </button>
      </div>

      {/* Revoke Confirmation */}
      <div className="p-4 bg-black rounded-xl shadow-md w-full max-w-md space-y-3">
        <h2 className="text-xl font-semibold">Revoke Confirmation</h2>
        <input
          type="number"
          placeholder="Transaction ID"
          value={txId}
          onChange={(e) => setTxId(e.target.value)}
          className="w-full p-2 border rounded"
        />
        <button className="w-full p-2 bg-red-500 text-white rounded hover:bg-red-600">
          Revoke Confirmation
        </button>
      </div>

      {/* Get Transaction Details */}
      <div className="p-4 bg-black rounded-xl shadow-md w-full max-w-md space-y-3">
        <h2 className="text-xl font-semibold">Get Transaction Details</h2>
        <input
          type="number"
          placeholder="Transaction ID"
          value={txId}
          onChange={(e) => setTxId(e.target.value)}
          className="w-full p-2 border rounded"
        />
        <button className="w-full p-2 bg-purple-500 text-white rounded hover:bg-purple-600">
          Get Transaction
        </button>
      </div>

      {/* Check Confirmation by Owner */}
      <div className="p-4 bg-black rounded-xl shadow-md w-full max-w-md space-y-3">
        <h2 className="text-xl font-semibold">Check Confirmation by Owner</h2>
        <input
          type="number"
          placeholder="Transaction ID"
          value={txId}
          onChange={(e) => setTxId(e.target.value)}
          className="w-full p-2 border rounded"
        />
        <input
          type="text"
          placeholder="Owner Address"
          value={ownerAddress}
          onChange={(e) => setOwnerAddress(e.target.value)}
          className="w-full p-2 border rounded"
        />
        <button className="w-full p-2 bg-yellow-500 text-white rounded hover:bg-yellow-600">
          Check Confirmation
        </button>
      </div>

      {/* Wallet Info */}
      <div className="p-4 bg-black rounded-xl shadow-md w-full max-w-md space-y-3">
        <h2 className="text-xl font-semibold">Wallet Info</h2>
        <button className="w-full p-2 bg-indigo-500 text-white rounded hover:bg-indigo-600">
          Get Wallet Balance
        </button>
        <button className="w-full p-2 bg-indigo-500 text-white rounded hover:bg-indigo-600">
          Get All Owners
        </button>
      </div>
    </div>
  );
};

export default App;
