
# Sahayak

Sahayak is an accessibility-focused digital services assistant for a hackathon.

## What is included

- Secure authentication with Supabase Auth
- Login, signup, logout and password reset
- User accessibility profile
- English, Hindi and Kannada UI
- Scholarship application demo
- Income certificate application demo
- Step-by-step forms
- Voice input using the browser Speech Recognition API where supported
- Text-to-speech
- Simple explanations
- High contrast mode
- Large text mode
- Keyboard-friendly controls
- Screen-reader-friendly semantic HTML
- Demo banking helper with fake data
- Demo assistance-center feature
- Responsive UI

## 1. Install

```bash
npm install
```

## 2. Create Supabase project

Create a project at Supabase.

In Supabase:
1. Open SQL Editor.
2. Run `supabase/schema.sql`.
3. In Authentication > Providers, enable Email.
4. For a hackathon demo, decide whether email confirmation should be required. If enabled, configure the confirmation URL for your deployed site.
5. Get the project URL and anon/publishable key from the project API settings.

## 3. Configure environment

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Set:

```env
VITE_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
```

Never put the Supabase service-role key in this frontend project.

## 4. Run

```bash
npm run dev
```

Open the local URL shown by Vite.

## 5. Build

```bash
npm run build
```

The production files will be in `dist/`.

## Important limitations

### Voice
The current implementation uses the browser Speech Recognition API when available. Browser support varies. The app always provides typing as a fallback.

### Government services
The scholarship and income-certificate flows are demo flows. They do not submit to real government systems.

### Banking
The banking helper uses fake data only. It does not connect to a bank.

### Assistance centers
The listed locations are demo/static locations and should not be presented as official centers.

## Security notes

- Authentication is handled by Supabase Auth.
- Passwords are not stored by this application.
- User profile access is protected with Supabase Row Level Security.
- Only the authenticated user's profile can be read or changed.
- Never expose a Supabase service-role key in the frontend.
- Before production use, add stronger validation, audit logging where appropriate, privacy policy, rate limits and security review.

## Hackathon development

Make meaningful Git commits as features are completed, for example:

- Initial project setup
- Added authentication
- Added accessible dashboard
- Added language selection
- Added scholarship flow
- Added voice input
- Added text-to-speech
- Added accessibility settings
- Added income certificate flow
- Added validation
- Final UI improvements


