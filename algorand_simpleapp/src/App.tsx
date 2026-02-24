import React, { useState } from "react";
import { useFaceDetection } from "./hooks/useFaceDetection";
import { useWallet } from "./hooks/useWallet";
import { sendReward } from "./utils/algorand";
import { formatAddress, happinessLevel } from "./utils/format";

const App: React.FC = () => {
  const { videoRef, expressions, detectedHappy, loadingModels } = useFaceDetection();
  const { account, connectWallet } = useWallet();
  const [txHash, setTxHash] = useState<string | null>(null);

  const claimAlgo = async () => {
    if (!account) return;
    const txId = await sendReward(account);
    setTxHash(txId);
  };

return (
  <div className="min-h-screen w-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full h-screen p-6">
      
      {/* Left Side (Wallet Info) */}
      <div className="bg-white rounded-3xl shadow-xl p-6 flex flex-col justify-center">
        <div className="text-4xl mb-4">😊</div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Smile to Earn</h1>
        <p className="text-gray-600">Show us your brightest smile and claim 0.01 ALGO!</p>
        
        <div className="mt-6">
          {account ? (
            <div className="bg-gray-50 rounded-xl p-4">
              <p className="text-sm text-gray-600 mb-1">Connected Wallet</p>
              <p className="font-mono">{formatAddress(account)}</p>
            </div>
          ) : (
            <button
              onClick={connectWallet}
              className="w-full mt-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold py-4 px-6 rounded-2xl shadow-lg"
            >
              🔗 Connect Pera Wallet
            </button>
          )}
        </div>
      </div>

      {/* Right Side (Camera Feed) */}
      <div className="bg-white rounded-3xl shadow-xl p-6 flex flex-col items-center justify-center md:col-span-2">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Camera Feed</h3>
        
        <video
          ref={videoRef}
          autoPlay
          muted
          playsInline
          className="rounded-2xl border-4 border-gray-200 shadow-lg w-full h-[60vh] object-cover"
          style={{ transform: "scaleX(-1)" }}
        />

        {expressions && (
          <div className="mt-6 w-full max-w-3xl">
            <p className="font-medium text-gray-700">
              Happiness Level: {happinessLevel(expressions)}%
            </p>
            <div className="w-full bg-gray-200 rounded-full h-3 mt-2">
              <div
                className={`h-3 rounded-full ${
                  happinessLevel(expressions) >= 70 ? "bg-green-500" : "bg-yellow-400"
                }`}
                style={{ width: `${Math.min(happinessLevel(expressions), 100)}%` }}
              />
            </div>
          </div>
        )}

        {detectedHappy && account && !txHash && (
          <button
            onClick={claimAlgo}
            className="w-full mt-6 bg-gradient-to-r from-green-500 to-green-600 text-white font-bold py-4 px-6 rounded-2xl shadow-lg max-w-3xl"
          >
            🎁 Claim Your 0.01 ALGO
          </button>
        )}

        {txHash && (
          <div className="mt-6 text-center">
            <h3 className="text-xl font-bold text-green-600 mb-2">🎊 Congratulations!</h3>
            <p className="text-gray-600 mb-4">Your ALGO has been successfully claimed!</p>
            <a
              href={`https://lora.algokit.io/testnet/tx/${txHash}`}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 bg-blue-50 text-blue-600 rounded-xl text-sm"
            >
              View on AlgoExplorer
            </a>
          </div>
        )}
      </div>

    </div>
  </div>
);



};

export default App;
