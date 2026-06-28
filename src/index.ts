import readline from "readline-sync";
import { Connection, clusterApiUrl } from "@solana/web3.js";

const connection = new Connection(clusterApiUrl("mainnet-beta"));

const PROGRAMS: Record<string, string> = {
  "11111111111111111111111111111111": "🖥️ System Program",
  ComputeBudget111111111111111111111111111111: "⚙️ Compute Budget",
  TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA: "🪙 SPL Token Program",
  ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL: "📦 Associated Token Program",
};

async function main() {
  console.clear();

  console.log("======================================");
  console.log("🟣 Solana AI Transaction Inspector");
  console.log("======================================\n");

  const signature = readline
    .question("Paste a transaction signature:\n> ")
    .trim();

  if (!signature) {
    console.log("\n❌ No signature entered.");
    return;
  }

  console.log("\n⏳ Fetching transaction...\n");

  try {
    const tx = await connection.getParsedTransaction(signature, {
      maxSupportedTransactionVersion: 0,
    });

    if (!tx) {
      console.log("❌ Transaction not found.");
      return;
    }

    const fee = tx.meta?.fee ?? 0;
    const feeSol = fee / 1_000_000_000;

    console.log("======================================");
    console.log("📄 TRANSACTION SUMMARY");
    console.log("======================================");

    console.log(`Status       : ${tx.meta?.err ? "❌ Failed" : "✅ Success"}`);
    console.log(`Slot         : ${tx.slot}`);
    console.log(
      `Block Time   : ${
        tx.blockTime
          ? new Date(tx.blockTime * 1000).toLocaleString()
          : "Unknown"
      }`,
    );
    console.log(`Fee          : ${feeSol} SOL`);
    console.log(`Accounts     : ${tx.transaction.message.accountKeys.length}`);
    console.log(`Instructions : ${tx.transaction.message.instructions.length}`);

    console.log("\n======================================");
    console.log("📦 PROGRAMS USED");
    console.log("======================================");

    const found = new Set<string>();

    tx.transaction.message.instructions.forEach((instruction: any) => {
      if (instruction.programId) {
        const id = instruction.programId.toString();

        found.add(PROGRAMS[id] || id);
      }
    });

    found.forEach((program) => {
      console.log("• " + program);
    });

    console.log("\n======================================");
    console.log("🤖 AI SUMMARY");
    console.log("======================================");

    if (!tx.meta?.err) {
      console.log("✅ Transaction executed successfully.");
    } else {
      console.log("❌ Transaction failed.");
    }

    console.log(
      `The transaction contains ${tx.transaction.message.instructions.length} instruction(s).`,
    );

    console.log(
      `It interacted with ${tx.transaction.message.accountKeys.length} account(s).`,
    );

    console.log(`Network fee paid: ${feeSol} SOL.`);

    console.log("\n======================================");
    console.log("✔ Inspection Complete");
    console.log("======================================");
  } catch (err) {
    console.log("\n❌ Invalid transaction signature.");
  }
}

main();
