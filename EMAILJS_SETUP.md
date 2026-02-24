# EmailJS Setup Guide

This guide will help you set up EmailJS to enable the contact form on your portfolio website.

## Step 1: Create an EmailJS Account

1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Click **"Sign Up"** (or **"Log In"** if you already have an account)
3. Create a free account (you can use Google, GitHub, or email)

## Step 2: Create an Email Service

1. Once logged in, go to **"Email Services"** in the left sidebar
2. Click **"Add New Service"**
3. Choose your email provider:
   - **Gmail** (recommended for personal use)
   - **Outlook** (if you want to use your Outlook email)
   - Or any other supported provider
4. Follow the setup instructions for your chosen provider
5. After setup, you'll see your **Service ID** (e.g., `service_xxxxxxx`)
   - **Note**: You already have `service_dj68kef` - verify this is correct

## Step 3: Create an Email Template

1. Go to **"Email Templates"** in the left sidebar
2. Click **"Create New Template"**
3. Choose a template or start from scratch
4. Configure your template with these variables:
   - `{{from_name}}` - Sender's name
   - `{{from_email}}` - Sender's email
   - `{{subject}}` - Email subject
   - `{{message}}` - Message content
   - `{{to_email}}` - Your email (debangee.das@outlook.com)
   - `{{reply_to}}` - Reply-to email (sender's email)

5. **Example Template Configuration:**
   ```
   Subject: {{subject}}
   
   From: {{from_name}} ({{from_email}})
   Reply-To: {{reply_to}}
   
   Message:
   {{message}}
   ```

6. Save the template and note your **Template ID** (e.g., `template_xxxxxxx`)

## Step 4: Get Your Public Key

1. Go to **"Account"** → **"General"** in the left sidebar
2. Find your **Public Key** (also called **User ID** or **API Key**)
   - It should look like: `xxxxxxxxxxxxx` (a long string)
   - **Note**: You have `vMaPHQGhZondFthR-` which looks incomplete - get the full key

## Step 5: Update Your Configuration

Open `src/components/AboutSection.tsx` and update the `EMAILJS_CONFIG` object:

```typescript
const EMAILJS_CONFIG = {
  SERVICE_ID: 'service_dj68kef',        // Your Service ID from Step 2
  TEMPLATE_ID: 'template_xxxxxxx',      // Your Template ID from Step 3
  PUBLIC_KEY: 'your_full_public_key',   // Your Public Key from Step 4
};
```

## Step 6: Test the Configuration

1. Start your development server: `npm run dev`
2. Navigate to the "About" section
3. Fill out the contact form
4. Submit the form
5. Check your email inbox for the test message

## Troubleshooting

### Error: "Email service not configured"
- Make sure all three values (SERVICE_ID, TEMPLATE_ID, PUBLIC_KEY) are filled in
- Ensure none of them still say "YOUR_XXX_ID" or "YOUR_PUBLIC_KEY"

### Error: "Invalid Email Configuration"
- Verify your Service ID is correct
- Verify your Template ID is correct
- Verify your Public Key is the complete key (not truncated)

### Email not received
- Check your spam folder
- Verify your email service is properly connected in EmailJS dashboard
- Check the EmailJS dashboard for error logs

## Free Tier Limits

EmailJS free tier includes:
- 200 emails per month
- Basic email templates
- Standard support

For more emails, consider upgrading to a paid plan.

## Security Note

For production, consider using environment variables instead of hardcoding credentials:

1. Create a `.env` file in your project root:
   ```
   VITE_EMAILJS_SERVICE_ID=service_dj68kef
   VITE_EMAILJS_TEMPLATE_ID=template_xxxxxxx
   VITE_EMAILJS_PUBLIC_KEY=your_public_key
   ```

2. Update `AboutSection.tsx` to use:
   ```typescript
   const EMAILJS_CONFIG = {
     SERVICE_ID: import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_dj68kef',
     TEMPLATE_ID: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'YOUR_TEMPLATE_ID',
     PUBLIC_KEY: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'vMaPHQGhZondFthR-',
   };
   ```

3. Add `.env` to your `.gitignore` file to keep credentials private

