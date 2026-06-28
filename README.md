# 🟣 Solana AI Transaction Inspector

A TypeScript command-line application that connects to the Solana blockchain, fetches transaction data, and presents it in a human-readable format.

## Features

- Connects to the Solana Mainnet
- Fetches transaction details using `@solana/web3.js`
- Displays:
  - Transaction status
  - Block slot
  - Block timestamp
  - Network fee (SOL and lamports)
  - Number of accounts involved
  - Number of instructions
  - Programs used in the transaction

- Generates a readable transaction summary
- Interactive command-line interface

## Technologies

- TypeScript
- Node.js
- Solana Web3.js
- readline-sync

## Installation

```bash
git clone https://github.com/YOUR_USERNAME/solana-ai-transaction-inspector.git

cd solana-ai-transaction-inspector

npm install
```

## Run

```bash
npx ts-node src/index.ts
```

Then paste a valid Solana transaction signature.

## Example Output

```
🟣 Solana AI Transaction Inspector

Status: ✅ Success

Slot: 429078563

Fee: 0.000007789 SOL

Programs Used

• Compute Budget
• SPL Token Program
• System Program

Summary

Transaction executed successfully.

The transaction interacted with multiple Solana programs.

Network fee paid: 0.000007789 SOL.
```

## Future Improvements

- AI-generated natural language explanations
- Automatic transaction type detection
- Risk analysis
- Token balance change summaries
- Wallet activity inspection
- Web interface

## Project Purpose

This project was created to learn Solana blockchain development, TypeScript, and transaction analysis while exploring how AI can improve blockchain usability by transforming complex transaction data into readable summaries.
