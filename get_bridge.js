const { ethers } = require("ethers");

// 베이스 세폴리아 공급자
const provider = new ethers.JsonRpcProvider("https://base-sepolia-rpc.publicnode.com");

// 브릿지 트랜잭션 ID
const bridgeTxHash = "0x80252f1f40b6234a658994d2c4da55c066eda1dac8bbab98dfedf61700df54fd";

async function getBridgeDetails() {
    try {
        console.log(`Fetching details for Bridge Tx: ${bridgeTxHash}\n`);
        const tx = await provider.getTransaction(bridgeTxHash);

        if (tx) {
            console.log("=== Bridge Transaction Details ===");
            console.log("Nonce:", tx.nonce);
            console.log("Amount Bridged (ETH):", ethers.formatEther(tx.value));
            console.log("Contract Interacted With (To):", tx.to);
        } else {
            console.log("Bridge transaction not found.");
        }
    } catch (error) {
        console.error("Error retrieving bridge transaction:", error);
    }
}

getBridgeDetails();
