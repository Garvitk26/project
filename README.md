# Stellar Pay

## Public GitHub Repository
- [Repository Link](https://github.com/Garvitk26/project) *(Update this with your actual public repository URL)*

## Project Description
Stellar Pay is a modern, web-based decentralized application (dApp) built to facilitate payments on the Stellar Testnet. It features a stunning cosmic-themed UI with glassmorphism effects, live balance tracking, and seamless integration with the Freighter wallet.

## Setup Instructions (How to Run Locally)

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd stellar-pay
   ```

2. **Install dependencies**:
   Ensure you have Node.js (v18+) installed.
   ```bash
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open in Browser**:
   Navigate to `http://localhost:5173` to view the application. Ensure your Freighter Wallet browser extension is installed and configured to use the **Testnet** network.

## Screenshots

### Wallet Connected — Send Payment
> Main dashboard showing the connected Freighter wallet (address `GC7SE0...CD33HL`), live balance of **10,299.69 XLM**, and the Send Payment form with destination address, amount, and memo fields.

![Wallet Connected & Send Payment UI](./screenshots/wallet_connected.png)

### Payment Sent — Transaction Confirmation
> Success state after a Testnet payment is submitted. Displays a confirmation checkmark, **"Payment Sent!"** heading, and the full transaction hash on the Stellar Testnet.

![Payment Sent Confirmation](./screenshots/payment_sent.png)

---
*Disclaimer: Running on Stellar Testnet — no real funds are involved. This application is for educational and testing purposes only.*
