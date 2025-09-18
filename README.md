# KYC/FICA Client Intake Form

A Next.js 15 application for collecting KYC/FICA (Know Your Customer / Financial Intelligence Centre Act) information from clients for South African financial advisory services.

## Features

- **Multi-step form** with 6 steps covering all required KYC/FICA information
- **Client-side risk profiling** with automatic scoring and band calculation
- **Conditional logic** with dynamic field visibility based on user responses
- **Form validation** using Zod schemas with comprehensive error handling
- **Responsive design** built with Tailwind CSS and shadcn/ui components
- **Secure submission** via serverless API proxy to n8n with HMAC signing
- **Spam protection** with honeypot fields and rate limiting
- **TypeScript** for type safety throughout the application

## Tech Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **shadcn/ui** for UI components
- **React Hook Form** + **Zod** for form management and validation
- **Lucide React** for icons
- **n8n** for workflow automation and data processing

## Project Structure

```
src/
├── app/
│   ├── (client)/
│   │   └── intake/page.tsx          # Main multi-step form
│   ├── api/submit/route.ts          # API proxy to n8n
│   ├── success/page.tsx             # Success confirmation page
│   ├── layout.tsx                   # Root layout
│   └── page.tsx                     # Home page (redirects to /intake)
├── components/
│   ├── ui/                          # shadcn/ui components
│   └── intake/                      # Form step components
│       ├── step1.tsx                # Client information
│       ├── step2.tsx                # Identity & residency
│       ├── step3.tsx                # Financial & tax
│       ├── step4.tsx                # AML/KYC
│       ├── step5.tsx                # Risk assessment
│       ├── step6.tsx                # Consent
│       └── review-step.tsx          # Review & confirmation
└── lib/
    ├── fetcher.ts                   # API helper functions
    ├── risk.ts                      # Risk scoring logic
    ├── utils.ts                     # Utility functions
    └── validation.ts                # Zod schemas
```

## Form Steps

1. **Client Information**: Basic contact details and client type
2. **Identity & Residency**: ID/passport, employment, and citizenship status
3. **Financial & Tax**: Income, education, marital status, and PEP declaration
4. **AML/KYC**: Source of funds/wealth, cross-border transactions, third-party relationships
5. **Risk Assessment**: 5-question risk profiling with automatic scoring
6. **Review & Consent**: Data review and POPIA/AML consent checkboxes

## Risk Profiling

The application includes a 5-question risk assessment that calculates:
- **Risk Score**: 5-25 points
- **Risk Bands**: Conservative (5-9), Moderate (10-14), Balanced (15-19), Growth (20-22), Aggressive (23-25)

## Installation & Setup

### Prerequisites

- Node.js 18+ and npm
- Access to n8n instance at `https://n8n.flowfactory.co.za`

### Local Development

1. **Clone and install dependencies:**
   ```bash
   git clone <repository-url>
   cd kyc-intake
   npm install
   ```

2. **Environment setup:**
   ```bash
   cp .env.example .env.local
   ```

   Configure the following variables:
   ```env
   N8N_WEBHOOK_URL=https://n8n.flowfactory.co.za/webhook/kyc-intake
   N8N_SHARED_SECRET=your-shared-secret-here
   APP_URL=http://localhost:3000
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

## Deployment

### Netlify Deployment

1. **Connect repository** to Netlify
2. **Set environment variables** in Netlify dashboard:
   - `N8N_WEBHOOK_URL`
   - `N8N_SHARED_SECRET`
   - `APP_URL` (your production domain)
3. **Deploy settings:**
   - Build command: `npm run build`
   - Publish directory: `.next`
   - Functions directory: `netlify/functions` (auto-configured)

The application will automatically deploy using Netlify's Next.js runtime.

## Security Features

- **Server-side proxy**: n8n webhook URL and secret never exposed to client
- **HMAC signing**: All requests to n8n are cryptographically signed
- **Rate limiting**: IP-based request throttling (5 requests per 15 minutes)
- **Honeypot protection**: Hidden fields to detect bots
- **Input validation**: Comprehensive Zod schemas prevent invalid data
- **HTTPS enforcement**: All production traffic encrypted

## n8n Integration

### Expected Webhook Structure

The API proxy sends signed requests to n8n with:

**Headers:**
```
Content-Type: application/json
X-Signature: base64(HMAC_SHA256(body, N8N_SHARED_SECRET))
X-App: kyc-intake
X-Ref: <optional-reference>
```

**Payload:** Complete form data including:
- All client information fields
- Risk score and band
- Server-added metadata (IP, user agent, timestamp)

### n8n Workflow Requirements

Your n8n workflow should:
1. **Validate signature** using the shared secret
2. **Transform data** as needed (flatten arrays, format fields)
3. **Append to Google Sheets** with proper column mapping
4. **Send notification email** to the advisor
5. **Return appropriate HTTP status** (200/204 for success)

## API Endpoints

### POST `/api/submit`

Accepts form submission and proxies to n8n.

**Request:** JSON payload with complete form data
**Response:**
- `204 No Content` on success
- `400 Bad Request` for validation errors
- `429 Too Many Requests` for rate limiting
- `500 Internal Server Error` for server issues

## Development Commands

```bash
npm run dev          # Start development server
npm run build        # Create production build
npm run start        # Start production server
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript compiler
```

## Environment Variables

| Variable | Description | Required | Default |
|----------|-------------|----------|---------|
| `N8N_WEBHOOK_URL` | n8n webhook endpoint | Yes | `https://n8n.flowfactory.co.za/webhook/kyc-intake` |
| `N8N_SHARED_SECRET` | HMAC signing key | Yes | - |
| `APP_URL` | Public application URL | Yes | `http://localhost:3000` |

## Browser Support

- Chrome/Edge 88+
- Firefox 85+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Contributing

1. Follow the existing code style and patterns
2. Add appropriate TypeScript types
3. Include validation for new form fields
4. Test thoroughly across different devices
5. Update documentation for any API changes

## License

This project is proprietary software for financial advisory services.

## Support

For technical issues or deployment questions, refer to the project documentation or contact the development team.
