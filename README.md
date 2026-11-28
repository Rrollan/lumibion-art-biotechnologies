# LUMIBION Art Biotechnologies

Website for the LUMIBION crop nutrition research programme. Production is at [lumibion.com](https://lumibion.com/). The former GitHub Pages address forwards visitors to the same page on the company domain.

## Build locally

```sh
npm ci
npm run build
npm run dev
```

The static build is written to `dist/`. The contact form uses the production contact service. To test sending locally, use `deploy/enquiries.py` with a disposable `STATE_DIRECTORY` and set `LUMIBION_ORIGIN` to the test site's origin. Forward `/api/enquiries` to port `8374` in the local test web server.

The editorial illustrations in `public/assets/illustrations` were created with ImageGen. The silent wheat-kernel, field and laboratory animations use Seedance 2.5 exports from Higgsfield. The kernel and lab views animate when selected. The field plays while visible, with a pause control and a still for visitors who prefer reduced motion.

## Production

Nginx serves `/var/www/lumibion/current`, a symlink to a static release. Upload a new build into a fresh directory under `/var/www/lumibion/releases/`, then change the symlink after validating the build. Keep the previous release for rollback. `deploy/nginx.conf` contains the production virtual hosts and `deploy/lumibion-enquiries.service` runs the contact inbox.

The contact service writes private JSON files to its systemd state directory. Read submissions through the server's authorized administrator account in `/var/lib/lumibion-enquiries`. Files expire after 90 days. The service has no public inbox or dependency on email delivery.

GitHub Actions builds the website for verification and publishes the redirect pages separately. The company-domain release is deployed to the server.
