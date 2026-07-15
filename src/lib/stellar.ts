"use client";

import {
  Contract,
  nativeToScVal,
  scValToNative,
  TransactionBuilder,
} from "@stellar/stellar-sdk";
import { rpc } from "@stellar/stellar-sdk";
import * as freighter from "@stellar/freighter-api";

const NETWORK = process.env.NEXT_PUBLIC_STELLAR_NETWORK || "testnet";
const RPC_URL =
  NETWORK === "mainnet"
    ? "https://soroban-rpc.mainnet.stellar.org"
    : "https://soroban-rpc.testnet.stellar.org";

export const NETWORK_PASSPHRASE =
  NETWORK === "mainnet"
    ? "Public Global Stellar Network ; September 2015"
    : "Test SDF Network ; September 2015";

export const SERVER_RPC = new rpc.Server(RPC_URL, { allowHttp: false });

export async function isConnected(): Promise<boolean> {
  try {
    const result = await freighter.isConnected();
    return result.isConnected;
  } catch {
    return false;
  }
}

export async function getAddress(): Promise<string> {
  try {
    const result = await freighter.getAddress();
    if (result.error) throw new Error(String(result.error));
    return result.address;
  } catch {
    throw new Error("Wallet not connected");
  }
}

export async function signTransaction(
  xdr: string,
  opts?: { networkPassphrase?: string }
): Promise<string> {
  const result = await freighter.signTransaction(xdr, {
    networkPassphrase: opts?.networkPassphrase || NETWORK_PASSPHRASE,
  });
  if (result.error) throw new Error(String(result.error));
  return result.signedTxXdr;
}

export async function invokeContract(
  contractAddress: string,
  method: string,
  args: unknown[],
  sender: string
): Promise<unknown> {
  const contract = new Contract(contractAddress);
  const account = await SERVER_RPC.getAccount(sender);

  const operation = contract.call(
    method,
    ...args.map((arg) => nativeToScVal(arg))
  );

  const txBuilder = new TransactionBuilder(account, {
    fee: "100000",
    networkPassphrase: NETWORK_PASSPHRASE,
  });

  const tx = txBuilder.addOperation(operation).setTimeout(300).build();

  const preparedTx = await SERVER_RPC.prepareTransaction(tx);
  await signTransaction(preparedTx.toXDR());

  const response = await SERVER_RPC.sendTransaction(preparedTx);

  if (response.status === "ERROR") {
    throw new Error(`Transaction failed: ${JSON.stringify(response.errorResult)}`);
  }

  const finalResult = await SERVER_RPC.getTransaction(response.hash);

  if (finalResult.status !== rpc.Api.GetTransactionStatus.SUCCESS) {
    throw new Error(`Transaction not successful: ${finalResult.status}`);
  }

  if (finalResult.returnValue) {
    return scValToNative(finalResult.returnValue);
  }

  return null;
}

export { NETWORK, RPC_URL };
