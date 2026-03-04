# Deployment Guide

## Produktionsoptimierungen

### 1. Build optimieren

```bash
npm run build
```

Dies erstellt eine optimierte Production-Version in `.next/`

### 2. Environment Variablen setzen

Erstellen Sie `.env.production.local`:

```
NEXT_PUBLIC_API_URL=https://api.ikksüdwest.de
NEXT_PUBLIC_GA_ID=UA-XXXXX-Y
NEXT_PUBLIC_ENABLE_PWA=true
```

## Deployment auf Vercel (Empfohlen)

Vercel ist der Schöpfer von Next.js und bietet nahtlose Integration.

### Quick Start

1. **Vercel Account erstellen**: https://vercel.com

2. **GitHub verbinden**:
   ```bash
   git push origin main
   ```

3. **In Vercel importieren**:
   - Dashboard → New Project
   - GitHub Repo auswählen
   - Environment Variablen einstellen
   - Deploy!

4. **Custom Domain (optional)**:
   - Projekt Settings → Domains
   - Custom Domain hinzufügen

### Deployment mit Vercel CLI

```bash
# Vercel CLI installieren
npm i -g vercel

# Deployen
vercel

# Production deployen
vercel --prod
```

## Deployment auf eigenen Server

### Voraussetzungen

- Node.js 18+ Server
- npm oder yarn
- PM2 oder systemd für Process Management
- Nginx oder Apache Reverse Proxy
- SSL/TLS Certificate (Let's Encrypt)

### Schritt 1: Server vorbereiten

```bash
# SSH in Server
ssh user@your-server.com

# Node.js installieren
curl https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
nvm install 18

# PM2 installieren
npm install -g pm2
```

### Schritt 2: Code deployen

```bash
# Repository klonen
git clone https://github.com/yourusername/ci-dashboard.git
cd ci-dashboard

# Dependencies installieren
npm ci --production

# Build erstellen
npm run build

# Environment Variablen setzen
cp .env.example .env.production.local
nano .env.production.local  # Konfigurieren
```

### Schritt 3: PM2 konfigurieren

Erstellen Sie `ecosystem.config.js`:

```javascript
module.exports = {
  apps: [{
    name: 'ci-dashboard',
    script: './node_modules/.bin/next',
    args: 'start',
    instances: 'max',
    exec_mode: 'cluster',
    env: {
      NODE_ENV: 'production'
    },
    error_file: './logs/pm2-error.log',
    out_file: './logs/pm2-out.log',
    log_file: './logs/pm2-combined.log',
    time_format: 'YYYY-MM-DD HH:mm:ss Z'
  }]
}
```

Starten Sie die App:

```bash
pm2 start ecosystem.config.js
pm2 save
pm2 startup
```

### Schritt 4: Nginx konfigurieren

Erstellen Sie `/etc/nginx/sites-available/ci-dashboard`:

```nginx
upstream ci_dashboard {
  server 127.0.0.1:3000;
}

server {
  listen 80;
  listen [::]:80;
  
  server_name dashboard.ikksüdwest.de;
  
  # Redirect to HTTPS
  return 301 https://$server_name$request_uri;
}

server {
  listen 443 ssl http2;
  listen [::]:443 ssl http2;
  
  server_name dashboard.ikksüdwest.de;
  
  # SSL Certificates
  ssl_certificate /etc/letsencrypt/live/dashboard.ikksüdwest.de/fullchain.pem;
  ssl_certificate_key /etc/letsencrypt/live/dashboard.ikksüdwest.de/privkey.pem;
  
  # Security Headers
  add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
  add_header X-Frame-Options "SAMEORIGIN" always;
  add_header X-Content-Type-Options "nosniff" always;
  add_header X-XSS-Protection "1; mode=block" always;
  
  # Proxy
  location / {
    proxy_pass http://ci_dashboard;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection 'upgrade';
    proxy_set_header Host $host;
    proxy_cache_bypass $http_upgrade;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
  }
  
  # Static Assets Caching
  location /_next/static {
    expires 365d;
    add_header Cache-Control "public, immutable";
  }
  
  location /public {
    expires 365d;
    add_header Cache-Control "public, immutable";
  }
}
```

Aktivieren Sie die Site:

```bash
sudo ln -s /etc/nginx/sites-available/ci-dashboard \
           /etc/nginx/sites-enabled/

sudo nginx -t
sudo systemctl restart nginx
```

### Schritt 5: SSL-Zertifikat (Let's Encrypt)

```bash
# Certbot installieren
sudo apt install certbot python3-certbot-nginx

# Zertifikat erhalten
sudo certbot certonly --nginx -d dashboard.ikksüdwest.de

# Automatische Erneuerung prüfen
sudo certbot renew --dry-run
```

## Deployment auf Docker

### Dockerfile

```dockerfile
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:18-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY package*.json ./
RUN npm ci --only=production
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public

EXPOSE 3000
CMD ["npm", "start"]
```

### Build und Run

```bash
# Build
docker build -t ci-dashboard .

# Run
docker run -p 3000:3000 \
  -e NEXT_PUBLIC_API_URL=https://api.example.com \
  ci-dashboard
```

## Deployment auf AWS

### Option 1: Amplify

```bash
# Amplify CLI installieren
npm install -g @aws-amplify/cli

# Initialisieren
amplify init

# Deploy
amplify publish
```

### Option 2: EC2 + ELB

1. EC2 Instance (Ubuntu 22.04 t3.micro)
2. Elastic IP zuweisen
3. Application Load Balancer erstellen
4. Folgen Sie "Eigenen Server" Anleitung oben

## Monitoring und Logging

### PM2 Plus (Empfohlen)

```bash
pm2 install pm2-auto-pull
pm2 link  # Monitor auf dashboard.pm2.io
```

### Alternative: ELK Stack

```bash
# Elasticsearch, Logstash, Kibana Installation
# Komplexer, aber sehr mächtig für große Deployments
```

## Performance Monitoring

### Vercel Analytics (auf Vercel)

Automatisch aktiviert mit einfachen Konfigurationen.

### Self-Hosted: Google Analytics

Aktivieren Sie in `.env.production.local`:

```
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

## Security Checklist

- [ ] HTTPS/SSL aktiviert
- [ ] Security Headers gesetzt
- [ ] Environment Variablen schützen
- [ ] Database credentials sicher
- [ ] Regelmäßige Backups
- [ ] Firewall konfiguriert
- [ ] DDoS Protection (z.B. Cloudflare)
- [ ] Security Updates regelmäßig

## Rollback Procedure

### Mit PM2

```bash
pm2 revert  # Letzte Version wiederherstellen
```

### Mit Git

```bash
git log --oneline
git revert <commit-hash>
git push
```

## Continuous Deployment

### GitHub Actions

Siehe `.github/workflows/build.yml` für automatische Deployments.

Konfigurieren Sie Vercel Token in GitHub Secrets für auto-deploy.

## Häufige Probleme

### "Cannot find module"

```bash
npm ci --production
npm run build
```

### Port bereits in Verwendung

```bash
lsof -i :3000
kill -9 <PID>
```

### Out of Memory

```bash
# Erhöhen Sie Node Speicher
NODE_OPTIONS=--max-old-space-size=2048 npm start
```

## Support und Hilfe

- Dokumentation: `/docs`
- Issues: GitHub Issues
- Email: deployment@ikksüdwest.de
