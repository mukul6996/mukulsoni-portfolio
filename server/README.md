# Contact API Server

Express + Nodemailer backend for the portfolio contact form.

## Setup

1. Install dependencies:

```bash
cd server
npm install
```

2. Copy environment variables:

```bash
cp .env.example .env
```

3. Add your Gmail App Password to `.env` (see below).

4. Start the server:

```bash
npm run dev
```

The API runs at `http://localhost:5001`.

> **macOS note:** Port 5000 is used by the AirPlay Receiver (Control Center), so this server defaults to **5001**. If you'd rather use 5000, disable it under System Settings → General → AirDrop & Handoff → AirPlay Receiver.

## Gmail App Password

Google requires an **App Password** when using SMTP with a personal Gmail account.

1. Enable **2-Step Verification** on your Google Account:
   https://myaccount.google.com/security

2. Open **App passwords**:
   https://myaccount.google.com/apppasswords

3. Create a new app password (choose "Mail" and your device).

4. Copy the 16-character password into `server/.env`:

```
EMAIL_PASS=xxxx xxxx xxxx xxxx
```

Use `EMAIL_USER=mukul.soni0007@gmail.com` (your Gmail address).

## API

### `POST /api/contact`

**Body:**

```json
{
  "name": "John Doe",
  "email": "john@email.com",
  "message": "Hello Mukul..."
}
```

**Success (200):**

```json
{
  "success": true,
  "message": "Email sent successfully."
}
```

**Validation error (400):**

```json
{
  "success": false,
  "message": "Name is required.",
  "errors": ["Name is required."]
}
```

## Frontend

In the project root, set:

```
NEXT_PUBLIC_API_URL=http://localhost:5001
```

Run the Next.js app (`npm run dev`) and this server (`npm run dev` in `server/`) in separate terminals.

For production, deploy the server separately and set `CLIENT_URL` to your live portfolio URL.
