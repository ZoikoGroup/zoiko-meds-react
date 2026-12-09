# Zoiko Meds - Node container (API routes, OCR scan, SMTP run server-side)
FROM node:20-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
# Baked into the browser code at build time (same values the old VM used).
ARG NEXT_PUBLIC_API_URL=https://api.zoikomeds.com/api
ARG NEXT_PUBLIC_APP_URL=https://app.zoikomeds.com
ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL NEXT_PUBLIC_APP_URL=$NEXT_PUBLIC_APP_URL
COPY . .
RUN npm run build

FROM node:20-alpine
WORKDIR /app
ENV NODE_ENV=production PORT=3000 HOSTNAME=0.0.0.0
COPY --from=build /app/.next/standalone ./
COPY --from=build /app/.next/static ./.next/static
COPY --from=build /app/public ./public
# Runtime JSON "database" (submissions, verified network): mounted from the host.
COPY --from=build /app/data ./data
RUN mkdir -p /app/data && chown -R node:node /app/data
USER node
EXPOSE 3000
CMD ["node", "server.js"]
