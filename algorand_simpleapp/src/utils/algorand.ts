import algosdk from "algosdk";

const algod = new algosdk.Algodv2("", "https://testnet-api.algonode.cloud", "");

const ADMIN_MNEMONIC = "little census bottom cover potato they cherry issue first until unveil wife early swap margin safe boil shoe pull excess acquire direct notice ability clerk"; // 🔒 put this in .env
const ADMIN_ACCOUNT = algosdk.mnemonicToSecretKey(ADMIN_MNEMONIC);

export const sendReward = async (receiver: string) => {
  const suggestedParams = await algod.getTransactionParams().do();
  const txn = algosdk.makePaymentTxnWithSuggestedParamsFromObject({
    sender: ADMIN_ACCOUNT.addr,
    receiver,
    amount: 10000, // 0.01 ALGO
    note: new TextEncoder().encode("Smile reward 🎉"),
    suggestedParams,
  });

  const signedTxn = txn.signTxn(ADMIN_ACCOUNT.sk);
  const txId = txn.txID().toString();

  await algod.sendRawTransaction(signedTxn).do();
  await algosdk.waitForConfirmation(algod, txId, 10);

  return txId;
};
