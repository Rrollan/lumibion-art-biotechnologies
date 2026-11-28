# LUMIBION Art Biotechnologies

Website for the LUMIBION crop nutrition research programme. Production is at [lumibion.com](https://lumibion.com/). The former GitHub Pages address forwards visitors to the same page on the company domain.

## Build locally

```sh
npm ci
npm run build
npm run dev
```

The static build is written to `dist/`. The contact form uses the production contact service. To test sending locally, use `deploy/enquiries.py` with a disposable `STATE_DIRECTORY` and set `LUMIBION_ORIGIN` to the test site's origin. Forward `/api/enquiries` to port `8374` in the local test web server.

The images in `public/assets/illustrations` were created with ImageGen. The home page research journey changes scenes with scroll position and supports direct chapter links. The two 25-second hero films in `public/assets/field` alternate in a loop. The first edits the supplied upscaled aerial footage with an upscaled Seedance 2.5 close-up. The second is an upscaled Seedance field glide. The hero and 24-second tractor loop use 1440p sources, pause offscreen, and use separate mobile encodes. The films use still frames when reduced motion is enabled. The home-page research journey keeps headings stationary on wide screens as the illustrations glide along the horizontal path. Small screens and reduced motion use a vertical reading layout. The trial-plot clip starts only when it comes into view.

The expanding study-group panel uses SL UI Library `matte-buttons-details-disclosure-v11` (`buttons-details-disclosure-v11`). The contact form uses `matte-buttons-send-message-v11` (`buttons-send-message-v11`) with the site’s enquiry endpoint. The original exports and their licenses are in `vendor/sl-ui`.

## Production

Nginx serves `/var/www/lumibion/current`, a symlink to a static release. Upload a new build into a fresh directory under `/var/www/lumibion/releases/`, then change the symlink after validating the build. Keep the previous release for rollback. `deploy/nginx.conf` contains the production virtual hosts and `deploy/lumibion-enquiries.service` runs the contact inbox.

The contact service writes private JSON files to `/var/lib/lumibion-enquiries` and forwards new submissions to the configured Telegram group. The inbox copy expires after 90 days. Telegram manages its own message retention. If Telegram is unavailable, the service keeps the submission and retries in the background.

On the production host, set `LUMIBION_TELEGRAM_CHAT_ID` in the root-owned `/etc/lumibion/telegram.env` and store the bot token in `/etc/lumibion/telegram-token` with mode `0600`. Systemd loads the token as a service credential. Local runs can omit both settings to test storage without notifying the group.

GitHub Actions builds the website for verification and publishes the redirect pages separately. The company-domain release is deployed to the server.
