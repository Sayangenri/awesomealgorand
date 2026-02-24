import algosdk from "algosdk";

const algodClient = new algosdk.Algodv2(
  "",
  "https://testnet-api.4160.nodely.dev",
  ""
);

export async function deployToken({
  name,
  unit,
  supply,
  decimals,
  url
}) {
  try {
    const mnemonic =
      "during omit already empower burger ski pave system decline shadow metal receive organ better dad faculty traffic smoke coast arrow comfort priority canoe abandon shaft";

    const creator = algosdk.mnemonicToSecretKey(mnemonic);
    console.log("Using account:", creator.addr);

    const params = await algodClient.getTransactionParams().do();
    params.flatFee = true;
    params.fee = 1000;

    const txn = algosdk.makeAssetCreateTxnWithSuggestedParamsFromObject({
      sender: creator.addr,
      total: Number(supply),        // keep number, SDK handles it
      decimals: Number(decimals),
      unitName: unit,
      assetName: name,
      url: url || "",               // ✅ correct key
      defaultFrozen: false,
      manager: creator.addr,
      reserve: creator.addr,
      freeze: creator.addr,
      clawback: creator.addr,
      suggestedParams: params,
    });

    const signedTxn = txn.signTxn(creator.sk);
    const txId = txn.txID().toString();   // ✅ FIX

    console.log("Sending transaction:", txId);
    await algodClient.sendRawTransaction(signedTxn).do();

    console.log("Waiting for confirmation...");
    const confirmedTxn = await algosdk.waitForConfirmation(
      algodClient,
      txId,
      10
    );

    const assetId =
      confirmedTxn["asset-index"] ||
      confirmedTxn["assetIndex"];

    console.log("Token created. Asset ID:", assetId);
    return assetId;

  } catch (err) {
    console.error("Token deployment failed:", err);
    throw err;
  }
}
    