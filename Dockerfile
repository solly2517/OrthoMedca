FROM nginx:alpine

ENV PORT=80
ENV NGINX_ENVSUBST_FILTER=PORT

COPY nginx.conf.template /etc/nginx/templates/default.conf.template
COPY index.html styles.css app.js /usr/share/nginx/html/
COPY *.jpg *.png /usr/share/nginx/html/assets/

EXPOSE 80
