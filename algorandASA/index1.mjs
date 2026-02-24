import algosdk from "algosdk";

// Step 1: Setup Algod Clients

const algodServer = "https://testnet-api.4160.nodely.dev";
const algodPort = "";
const algodToken = "";
const algodClient = new algosdk.Algodv2(algodToken, algodServer, algodPort);

// Step 2: Check Node Status

async function getNodeStatus() {
  try {
    await algodClient.status().do();
    console.log("Node connection successful.");
    return true;
  } catch (err) {
    console.error("Failed to get node status:", err);
    return false;
  }
}

// Step 3: Deploy Token

async function deployToken() {
  const isConnected = await getNodeStatus();
  if (!isConnected) {
    console.error("Cannot proceed: Node connection failed.");
    return;
  }

  const mnemonic =
    "during omit already empower burger ski pave system decline shadow metal receive organ better dad faculty traffic smoke coast arrow comfort priority canoe abandon shaft";

  let creator;

  try {
    creator = algosdk.mnemonicToSecretKey(mnemonic);
  } catch (error) {
    console.error("Failed to recover account from mnemonic:", error);
    return;
  }

  console.log("Using account address:", creator.addr.toString());

  try {
    // Get suggested transaction params
    const params = await algodClient.getTransactionParams().do();

    // Create ASA (Algorand Standard Asset)
    const txn = algosdk.makeAssetCreateTxnWithSuggestedParamsFromObject({
      sender: creator.addr,
      total: 1000000000,
      decimals: 2,
      defaultFrozen: false,
      unitName: "UNIT",
      assetName: "AlgoDemo",
      manager: creator.addr,
      reserve: creator.addr,
      freeze: creator.addr,
      clawback: creator.addr,
      url: "https://yourwebsite.com",
      note: new Uint8Array(0),
      suggestedParams: params,
    });

    console.log("Signing transaction...");
    const signedTxn = txn.signTxn(creator.sk);
    const txId = txn.txID().toString();
    console.log("Signed TxID:", txId);

    console.log("Sending transaction...");
    await algodClient.sendRawTransaction(signedTxn).do();
    console.log("Transaction sent successfully. TxID:", txId);

    console.log("Waiting for confirmation...");
    const confirmedTxn = await algosdk.waitForConfirmation(algodClient, txId, 10);

    const assetId =
      confirmedTxn["asset-index"] ||
      confirmedTxn["assetIndex"] ||
      confirmedTxn?.innerTxns?.[0]?.["asset-index"];

    if (!assetId) {
      console.warn("Asset ID not found in confirmation response:", confirmedTxn);
    }

    console.log("Token created successfully.");
    console.log("Asset ID:", assetId);
    console.log(`Verify on AlgoExplorer: https://testnet.algoexplorer.io/asset/${assetId}`);
  } catch (err) {
    console.error("Failed to deploy token:", err.message);
  }
}

// Run deployment
deployToken();
