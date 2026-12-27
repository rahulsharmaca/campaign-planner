# Campaign Planner: Vercel setup

Files:
- index.html: the site (landing page first, other pages reached from it)
- api/chat.js: server function that sends a question to your Lyzr agent

## 1. Put the folder on GitHub
Create a new repository (for example campaign-planner) and upload index.html and the api folder.

## 2. Import into Vercel
1. Sign in at vercel.com with GitHub.
2. Choose Add New, then Project, then import the repository.
3. Leave the build settings empty (no framework, no build command). Click Deploy.

## 3. Add the keys in Vercel (not in GitHub or in chat)
In the project: Settings, then Environment Variables. Add:
- LYZR_API_KEY: your Lyzr API key
- LYZR_AGENT_ID: the ID of your Lyzr agent
- LYZR_USER_ID (optional): any label for the user, for example tutor-test

Then open Deployments and redeploy so the keys take effect.

## 4. Test
Open the site, click the chat icon, send a question. If it fails, note the message shown and the Vercel function log.

## Notes
- The reply text is read from the field "response". If Lyzr returns a different field name, change one line in api/chat.js.
- Voice chat is not connected yet.
- Vercel Hobby (free) is for personal, non-commercial use. A business app needs the Pro plan.
