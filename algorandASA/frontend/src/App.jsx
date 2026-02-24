import { useEffect, useState } from "react";
import { PeraWalletConnect } from "@perawallet/connect";
import TokenForm from "./components/TokenForm";
import CreatedTokens from "./components/CreatedTokens";

const peraWallet = new PeraWalletConnect();

export default function App() {
  const [accountAddress, setAccountAddress] = useState(null);

  // 🔁 Reconnect wallet on refresh
  useEffect(() => {
    peraWallet.reconnectSession().then(accounts => {
      if (accounts.length) {
        setAccountAddress(accounts[0]);
      }
    });
  }, []);

  const connectWallet = async () => {
    try {
      const accounts = await peraWallet.connect();
      setAccountAddress(accounts[0]);
    } catch (err) {
      console.error("Wallet connection cancelled", err);
    }
  };

  const disconnectWallet = async () => {
    await peraWallet.disconnect();
    setAccountAddress(null);
  };

  return (
    <>
      <style>{`
        body {
          margin: 0;
          background: #ffffff;
          font-family: system-ui, -apple-system, BlinkMacSystemFont, sans-serif;
        }

        .app-container {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 40px 16px;
        }

        .app-content {
          width: 100%;
          max-width: 520px;
          text-align: center;
        }

        .app-title {
          font-size: 28px;
          font-weight: 700;
          margin-bottom: 8px;
          color: #000000;
        }

        .app-subtitle {
          font-size: 14px;
          color: #333333;
          margin-bottom: 20px;
        }

        .wallet-box {
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: #ffffff;
          padding: 10px 14px;
          border-radius: 10px;
          box-shadow: 0 6px 20px rgba(0,0,0,0.08);
          margin-bottom: 24px;
          font-size: 13px;
        }

        .wallet-btn {
          background: #000000;
          color: white;
          border: none;
          padding: 8px 14px;
          border-radius: 8px;
          cursor: pointer;
          font-size: 13px;
        }

        .wallet-btn.disconnect {
          background: #666666;
        }
      `}</style>

      <div className="app-container">
        <div className="app-content">
          <h1 className="app-title">Algorand Token Launcher</h1>
          <p className="app-subtitle">
            Create and launch your Algorand Standard Asset in minutes
          </p>

          {/* 🔐 Wallet Connection */}
          <div className="wallet-box">
            {accountAddress ? (
              <>
                <span>
                  Connected: {accountAddress.slice(0, 6)}…
                  {accountAddress.slice(-4)}
                </span>
                <button
                  className="wallet-btn disconnect"
                  onClick={disconnectWallet}
                >
                  Disconnect
                </button>
              </>
            ) : (
              <>
                <span>Pera Wallet not connected</span>
                <button className="wallet-btn" onClick={connectWallet}>
                  Connect Wallet
                </button>
              </>
            )}
          </div>

          {/* 🚀 Token creation */}
          <TokenForm walletAddress={accountAddress} />

          {/* 📜 Show created tokens only when wallet is connected */}
          {accountAddress && (
            <CreatedTokens walletAddress={accountAddress} />
          )}
        </div>
      </div>
    </>
  );
}
