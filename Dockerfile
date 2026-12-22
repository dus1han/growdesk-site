# syntax=docker/dockerfile:1
#
# GrowDesk marketing site. The live page is the static site in site/ (one
# index.html plus images), served by nginx — no build step, no Node process.
#
# The earlier Next.js version (app/, components/) is kept in the repository but
# is not built or served. To go back to it, restore the builder stage from git
# history (commit 757a61d) and copy /app/out instead of site/.

FROM nginx:1.29-alpine
# Kept so `docker image inspect` shows the origin this image was deployed for
# (remote-deploy.sh compares it against the repository variable).
ARG SITE_URL=""
ENV SITE_URL=$SITE_URL
COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf
COPY site/ /usr/share/nginx/html/
EXPOSE 3000
