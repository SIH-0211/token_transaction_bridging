const { ethers } = require("ethers");

// Configure the provider for Sepolia Testnet
const provider = new ethers.JsonRpcProvider("https://ethereum-sepolia-rpc.publicnode.com");

// Replace with the Transaction Hash of your transfer
const txHash = "0x19ed56664321240353e45ee482fbf4b6d4aea0ae697f44f53e8b5772a59d0b62";

async function getTransactionDetails() {
    try {
        console.log(`Fetching details for Tx: ${txHash}\n`);
        const tx = await provider.getTransaction(txHash);

        if (tx) {
            console.log("=== Transaction Details ===");
            console.log("Nonce:", tx.nonce);
            console.log("Friend's Address (To):", tx.to);
            console.log("Amount Transferred (ETH):", ethers.formatEther(tx.value));
        } else {
            console.log("Transaction not found or hasn't been mined yet.");
        }
    } catch (error) {
        console.error("Error retrieving transaction:", error);
    }
}

getTransactionDetails();
