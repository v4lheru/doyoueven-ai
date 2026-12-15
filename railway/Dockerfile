FROM caddy:2.11.9-alpine
WORKDIR /srv
COPY Caddyfile /etc/caddy/Caddyfile
COPY dist/ ./dist/
CMD ["caddy", "run", "--config", "/etc/caddy/Caddyfile", "--adapter", "caddyfile"]
