/**
 * Utility for sending XLM on Stellar Testnet.
 * TODO:
 * - Build Stellar transaction for payment
 * - Sign transaction using Freighter
 * - Submit transaction to Horizon Testnet
 */

import * as StellarSdk from "@stellar/stellar-sdk";
import { signTransaction } from "@stellar/freighter-api";

const server = new StellarSdk.Horizon.Server('https://horizon-testnet.stellar.org');

export const sendXLM = async ({ sourcePublicKey, destinationAddress, amount, memo }) => {
  try {
    // 1. Load source account
    const sourceAccount = await server.loadAccount(sourcePublicKey);

    // 2. Fetch current base fee
    const fee = await server.fetchBaseFee();

    // 3. Build transaction
    const transactionBuilder = new StellarSdk.TransactionBuilder(sourceAccount, {
      fee: fee.toString(),
      networkPassphrase: StellarSdk.Networks.TESTNET,
    })
      .addOperation(StellarSdk.Operation.payment({
        destination: destinationAddress,
        asset: StellarSdk.Asset.native(),
        amount: amount.toString(),
      }))
      .setTimeout(30);

    // Add memo if provided
    if (memo) {
      transactionBuilder.addMemo(StellarSdk.Memo.text(memo));
    }

    const transaction = transactionBuilder.build();

    // 4. Convert to XDR (base64)
    const xdr = transaction.toEnvelope().toXDR('base64');

    // 5. Sign with Freighter
    const signedXdr = await signTransaction(xdr, {
      accountToSign: sourcePublicKey,
      networkPassphrase: StellarSdk.Networks.TESTNET,
    });

    // 6. Submit
    const result = await server.submitTransaction(
      new StellarSdk.Transaction(signedXdr, StellarSdk.Networks.TESTNET)
    );

    return { success: true, hash: result.hash };
  } catch (error) {
    console.error("Transaction failed:", error);
    
    let friendlyMessage = "An unexpected error occurred.";
    const resultCodes = error.response?.data?.extras?.result_codes;

    if (resultCodes) {
      if (resultCodes.operations?.includes("op_no_destination")) {
        friendlyMessage = "Destination account does not exist on Testnet.";
      } else if (resultCodes.operations?.includes("op_underfunded")) {
        friendlyMessage = "Insufficient balance for this transaction.";
      } else if (resultCodes.transaction === "tx_bad_auth") {
        friendlyMessage = "Authentication failed. Check your wallet.";
      }
    } else if (error.message?.includes("User declined")) {
      friendlyMessage = "Transaction canceled by user.";
    }

    return { success: false, error: friendlyMessage };
  }
};


