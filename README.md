# Friendly Knowledge Chat

An AI-powered content strategy assistant that helps you with content ideas, growth strategies, and automation advice. Built with React, TypeScript, and integrated with n8n workflows for intelligent conversations.

## Project Info

**Lovable Project URL**: https://lovable.dev/projects/ddef55ee-8ef6-479b-81b7-8e790917eec2

## Features

- 🤖 **AI Content Strategist** - Intelligent chatbot for content creation and strategy
- 💬 **Real-time Chat Interface** - Responsive and modern chat UI with smooth animations
- 🔄 **Session Management** - Persistent conversation sessions with unique identifiers
- 🚀 **Quick Prompts** - Pre-configured prompts to get started quickly
- 🎨 **Beautiful UI** - Built with shadcn/ui components and Tailwind CSS
- 🔗 **n8n Integration** - Webhook-based integration with n8n workflows

## Tech Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **Language**: TypeScript
- **UI Components**: shadcn/ui
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Backend**: n8n workflow webhook integration

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher) - [Install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)
- **npm** or **yarn** package manager
- **n8n account** - For webhook integration ([n8n.io](https://n8n.io))

## Getting Started

### 1. Clone the Repository

```sh
git clone <YOUR_GIT_URL>
cd friendly-knowledge-chat
```

### 2. Install Dependencies

```sh
npm install
```

### 3. Configure Webhook URL

⚠️ **IMPORTANT SECURITY STEP**: The webhook URL is currently set to a placeholder.

**Option A: Quick Setup (Not Recommended for Production)**

1. Open `src/components/AIChat.tsx`
2. Find line 35: `const webhookUrl = 'YOUR_WEBHOOK_URL_HERE';`
3. Replace `'YOUR_WEBHOOK_URL_HERE'` with your actual n8n webhook URL

**Option B: Environment Variables (Recommended)**

For better security, use environment variables:

1. Create a `.env` file in the project root:

```env
VITE_WEBHOOK_URL=https://your-n8n-instance.com/webhook/your-webhook-id
```

2. Create a `.env.example` file for documentation:

```env
# n8n webhook endpoint for AI chat functionality
VITE_WEBHOOK_URL=your_webhook_url_here
```

3. Update `src/vite-env.d.ts` to add type definitions:

```typescript
/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_WEBHOOK_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
```

4. Update `src/components/AIChat.tsx` line 35:

```typescript
const webhookUrl = import.meta.env.VITE_WEBHOOK_URL || 'YOUR_WEBHOOK_URL_HERE';

// Add validation
if (!webhookUrl || webhookUrl === 'YOUR_WEBHOOK_URL_HERE') {
  console.error('Webhook URL not configured. Please set VITE_WEBHOOK_URL in your .env file.');
}
```

5. Ensure `.env` is in your `.gitignore`:

```
.env
.env.local
.env.*.local
```

### 4. Set Up n8n Webhook

1. Create a new workflow in n8n
2. Add a Webhook node as the trigger
3. Configure the webhook to accept POST requests
4. Set the webhook to expect JSON data with the following structure:
   ```json
   {
     "message": "User's message",
     "sessionId": "Unique session identifier",
     "context": "content_strategy"
   }
   ```
5. Copy the webhook URL and configure it in your project (see step 3)
6. Ensure your workflow returns a response in one of these formats:
   - `{ "response": "AI reply" }`
   - `{ "output": "AI reply" }`
   - `[{ "output": "AI reply" }]`

### 5. Start Development Server

```sh
npm run dev
```

The application will start at `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint for code quality checks

## Project Structure

```
friendly-knowledge-chat/
├── src/
│   ├── components/
│   │   ├── ui/           # shadcn/ui components
│   │   └── AIChat.tsx    # Main chat component
│   ├── hooks/            # Custom React hooks
│   ├── lib/              # Utility functions
│   ├── App.tsx           # Main application component
│   └── main.tsx          # Application entry point
├── public/               # Static assets
├── .env                  # Environment variables (not in git)
├── .env.example          # Environment variables template
├── package.json          # Project dependencies
├── tsconfig.json         # TypeScript configuration
├── vite.config.ts        # Vite configuration
└── README.md            # This file
```

## Security Considerations

### 🔒 Important Security Notes

1. **Never commit sensitive data** - The `.env` file should NEVER be committed to git
2. **Use environment variables** - Store webhook URLs and API keys in environment variables
3. **Rotate compromised secrets** - If you accidentally expose a webhook URL, create a new webhook in n8n
4. **Remove console logging in production** - Remove or disable console logs that expose sensitive information
5. **HTTPS only** - Ensure your n8n webhook uses HTTPS
6. **Validate webhook responses** - The application validates webhook responses for security

### What Was Fixed

This project previously had a hardcoded webhook URL in the source code, which was a security vulnerability. The URL has been replaced with a placeholder `'YOUR_WEBHOOK_URL_HERE'` to prevent accidental exposure.

**If you're setting up this project:**
- The old webhook URL (if any) should be considered compromised and rotated in n8n
- Always use environment variables for sensitive configuration
- Review your git history and consider using tools like `git-secrets` or `trufflehog` to scan for exposed secrets

## Development Workflow

### Using Lovable

Simply visit the [Lovable Project](https://lovable.dev/projects/ddef55ee-8ef6-479b-81b7-8e790917eec2) and start prompting. Changes made via Lovable will be committed automatically to this repo.

### Using Your IDE

1. Make changes locally
2. Test using `npm run dev`
3. Build to verify: `npm run build`
4. Commit and push changes
5. Changes will be reflected in Lovable

### Using GitHub Codespaces

1. Navigate to the repository main page
2. Click "Code" → "Codespaces" → "New codespace"
3. Edit files in the cloud-based VS Code environment
4. Commit and push when done

## Deployment

### Deploy with Lovable

1. Open [Lovable](https://lovable.dev/projects/ddef55ee-8ef6-479b-81b7-8e790917eec2)
2. Click **Share → Publish**
3. Your app will be deployed automatically

### Manual Deployment

You can deploy to any static hosting service:

- **Vercel**: `vercel deploy`
- **Netlify**: `netlify deploy --prod`
- **GitHub Pages**: Use GitHub Actions workflow
- **Railway**, **Render**, etc.

**Important**: Remember to set environment variables in your hosting platform's settings!

## Custom Domain

You can connect a custom domain to your Lovable project:

1. Navigate to **Project > Settings > Domains**
2. Click **Connect Domain**
3. Follow the DNS configuration instructions

[Read more about custom domains](https://docs.lovable.dev/tips-tricks/custom-domain#step-by-step-guide)

## Chat Features

### Quick Prompts

The chat interface includes pre-configured quick prompts:
- "Help me create a content strategy"
- "Generate ideas for LinkedIn posts"
- "How can I automate my content workflow?"
- "What are trending topics in my niche?"
- "Create a week's worth of content ideas"

### Session Management

Each chat session is assigned a unique session ID in the format:
```
session_{timestamp}_{random_string}
```

This allows the AI to maintain context across multiple messages in a conversation.

### Message Flow

1. User sends a message through the chat interface
2. Message is sent to the configured n8n webhook with session context
3. n8n workflow processes the message (can include AI calls, data retrieval, etc.)
4. Workflow returns a response in JSON format
5. Response is displayed in the chat interface

## Troubleshooting

### Webhook Not Working

- Verify your webhook URL is correct and accessible
- Check that your n8n workflow is active
- Ensure your n8n instance is publicly accessible (or use ngrok for local testing)
- Check browser console for error messages
- Verify the webhook expects the correct JSON payload format

### Build Errors

```sh
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Clear Vite cache
rm -rf node_modules/.vite
npm run dev
```

### TypeScript Errors

```sh
# Ensure TypeScript is installed
npm install -D typescript

# Check tsconfig.json is properly configured
```

### Environment Variables Not Loading

- Ensure environment variables start with `VITE_` prefix
- Restart the dev server after changing `.env` file
- Check that `.env` is in the project root directory
- Verify the file is named exactly `.env` (not `.env.txt` or similar)

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/my-feature`
3. Make your changes
4. Test thoroughly
5. Commit your changes: `git commit -m 'Add my feature'`
6. Push to the branch: `git push origin feature/my-feature`
7. Open a Pull Request

## License

This project is part of the Lovable platform. Check your Lovable project settings for license information.

## Support

- **Lovable Documentation**: [docs.lovable.dev](https://docs.lovable.dev)
- **n8n Documentation**: [docs.n8n.io](https://docs.n8n.io)
- **Report Issues**: Use GitHub Issues for bug reports and feature requests

## Acknowledgments

- Built with [Lovable](https://lovable.dev)
- UI components from [shadcn/ui](https://ui.shadcn.com)
- Workflow automation by [n8n](https://n8n.io)

---

**Last Updated**: 2025-11-04

For questions or support, please open an issue on GitHub.
