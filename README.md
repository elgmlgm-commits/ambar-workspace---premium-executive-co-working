<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/fec8a89c-bd29-4495-b2bc-f60fe18d2163

## Deploy to Vercel

1. **Push to GitHub**: Push your code to a GitHub repository.
2. **Connect to Vercel**: Import your repository on [Vercel](https://vercel.com/new).
3. **Configure Settings**:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. **Add Environment Variables**: Add `GEMINI_API_KEY` to the Environment Variables section in the Vercel project settings.
5. **Deploy**: Click Deploy.

> [!NOTE]
> I have added a `vercel.json` file to handle SPA routing automatically.

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`
