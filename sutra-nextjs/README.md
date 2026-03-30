# 🧵 Sutra — The Global Life Navigator
### Next.js App | Mobile-First | Google Auth

> Read your hand. Read the stars. Check your energy.

---

## Setup

### 1. Install dependencies
```bash
cd sutra-nextjs
npm install
```

### 2. Configure environment
```bash
cp .env.local.example .env.local
```

Edit `.env.local` and fill in all values (see below for Google OAuth setup).

### 3. Run
```bash
npm run dev
```
Opens at http://localhost:3000

---

## Google OAuth Setup (one-time)

1. Go to [console.cloud.google.com](https://console.cloud.google.com)
2. Create a new project called **SutraAI**
3. Go to **APIs and Services > OAuth consent screen**
   - User type: External
   - App name: Sutra
   - Add your email as test user
4. Go to **APIs and Services > Credentials > Create Credentials > OAuth Client ID**
   - Application type: **Web application**
   - Authorised JavaScript origins:
     - `http://localhost:3000`
     - `https://your-production-domain.com`
   - Authorised redirect URIs:
     - `http://localhost:3000/api/auth/callback/google`
     - `https://your-production-domain.com/api/auth/callback/google`
5. Copy the **Client ID** and **Client Secret** into `.env.local`

### Generate NEXTAUTH_SECRET
```bash
# Mac / Linux
openssl rand -base64 32

# Windows PowerShell
[Convert]::ToBase64String([System.Security.Cryptography.RandomNumberGenerator]::GetBytes(32))
```

---

## Architecture

```
sutra-nextjs/
├── app/
│   ├── page.tsx                    # Main app — all 5 steps + reading + chatbot
│   ├── layout.tsx                  # Root layout with AuthProvider + mobile meta
│   ├── globals.css                 # Mobile-first RTNW theme
│   ├── auth/signin/page.tsx        # Google sign-in page
│   └── api/
│       ├── auth/[...nextauth]/     # Google OAuth handler (NextAuth)
│       ├── reading/route.ts        # Full Sutradhar pipeline (8 steps)
│       └── chat/route.ts           # Sutradhar chatbot endpoint
├── components/
│   ├── auth-provider.tsx           # NextAuth session wrapper
│   └── ui.tsx                      # All reusable UI components
├── lib/
│   ├── types.ts                    # TypeScript types
│   └── demo-data.ts                # Pre-built demo reading
└── .env.local.example              # Environment variables template
```

**Reading Pipeline (8 steps):**
Palm Analysis → Growth Story → Life Season → Energy State → Synthesis → Antidote Card → Fortune Outlook

---

## Deploy to Vercel

```bash
vercel deploy
```

Add all `.env.local` values as Environment Variables in Vercel dashboard.
Update `NEXTAUTH_URL` to your production URL.
Add your production URL to Google OAuth credentials.

---

## Tech Stack
- **Next.js 14** App Router
- **NextAuth v4** Google OAuth
- **Claude claude-sonnet-4-6** Vision + Text (Anthropic SDK)
- **Framer Motion** animations
- **Tailwind CSS** mobile-first design
- **TypeScript** throughout

---

## HTTPS Setup (Required for PII Data)

Sutra handles PII (palm images, birth data, personal readings). HTTPS is enforced at every layer.

### What is protected

| Layer | Protection |
|---|---|
| `middleware.ts` | Redirects all HTTP to HTTPS on every request |
| `next.config.js` | HSTS header forces HTTPS for 1 year |
| `next.config.js` | CSP blocks mixed content and unauthorised scripts |
| `next.config.js` | X-Frame-Options blocks clickjacking |
| `vercel.json` | Vercel enforces HTTPS at the CDN edge |

---

### Local HTTPS development (required for camera + OAuth)

Google OAuth and the device camera both require HTTPS even in local development.

**Step 1 — Install mkcert (one-time)**
```powershell
# Windows
winget install FiloSottile.mkcert

# Mac
brew install mkcert
```

**Step 2 — Install the local CA (one-time)**
```bash
mkcert -install
```

**Step 3 — Generate certificates for this project**
```bash
cd C:\SutraAI\sutra-nextjs
npm run setup:https
cd certificates
mkcert localhost 127.0.0.1 ::1
```

**Step 4 — Rename the generated files**
```
localhost+2.pem       ->  localhost.pem
localhost+2-key.pem   ->  localhost-key.pem
```

**Step 5 — Run with HTTPS**
```bash
cd C:\SutraAI\sutra-nextjs
npm run dev:https
```

App runs at: **https://localhost:3443**

---

### Production HTTPS (Vercel — automatic)

Vercel provides automatic SSL certificates with zero configuration.

```bash
# Deploy
vercel deploy --prod

# Set all environment variables in Vercel dashboard:
# ANTHROPIC_API_KEY
# NEXTAUTH_SECRET
# NEXTAUTH_URL=https://your-domain.com
# GOOGLE_CLIENT_ID
# GOOGLE_CLIENT_SECRET
```

Vercel automatically:
- Issues and renews SSL certificates (Let's Encrypt)
- Redirects all HTTP traffic to HTTPS
- Applies HSTS headers

---

### Update Google OAuth for production

After deploying, add your production URL to Google Cloud Console:

1. Go to **console.cloud.google.com > Credentials**
2. Edit your OAuth client
3. Add to Authorised JavaScript origins: `https://your-domain.com`
4. Add to Authorised redirect URIs: `https://your-domain.com/api/auth/callback/google`

---

### Security checklist

- [ ] `.env.local` is in `.gitignore` and never committed
- [ ] `certificates/` folder is in `.gitignore` and never committed
- [ ] `NEXTAUTH_SECRET` is a random 32-byte value
- [ ] `GOOGLE_CLIENT_SECRET` is stored only in environment variables
- [ ] Production deployment uses HTTPS with valid SSL certificate
- [ ] HSTS header is active (check with securityheaders.com)
- [ ] Google OAuth redirect URIs use HTTPS only

