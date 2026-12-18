# Deploy Verity

The frontend deploys to Vercel and the Python FastAPI backend deploys to Render.

## 1. Deploy the backend to Render

1. Push this repository to GitHub.
2. In Render, create a **Blueprint** and select the repository.
3. Render will detect `render.yaml` and create the `verity-api` web service.
4. Set `CORS_ORIGINS` to the Vercel frontend origin, for example:

   ```text
   https://your-project.vercel.app
   ```

5. Add provider keys in Render only if `LLM_PROVIDER` is changed from `mock`.
6. Verify the deployment:

   ```text
   https://YOUR-RENDER-SERVICE.onrender.com/api/health
   ```

The default local repository uses SQLite under `runtime/` and seed JSON under `data/`.
Render filesystem and SQLite state are ephemeral on redeploy/restart. Use Supabase
for durable run and campaign state by setting `REPO_BACKEND=supabase`,
`SUPABASE_URL`, and `SUPABASE_SERVICE_KEY` in Render.

## 2. Deploy the frontend to Vercel

1. Import the repository as a Vercel project.
2. Keep the repository root as the project root; `vercel.json` supplies the
   `web` build and output configuration.
3. Add these Vercel environment variables:

   ```text
   VITE_API_MODE=live
   VITE_API_URL=https://YOUR-RENDER-SERVICE.onrender.com
   ```

4. Deploy.
5. Return to Render and set `CORS_ORIGINS` to the final Vercel URL, then redeploy
   or restart the backend.

## Production checks

- Backend health: `GET /api/health`
- Frontend: open the Vercel URL and start a run
- CORS: verify browser network requests to `/api/businesses` succeed
- Secrets: never put provider keys in `VITE_*` variables
