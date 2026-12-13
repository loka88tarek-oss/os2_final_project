
# Use Nginx Alpine as Base Image
FROM nginx:alpine

# Copy Frontend Files
COPY index.html style.css script.js /usr/share/nginx/html/

# Copy Nginx Configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Expose Port 80
EXPOSE 80
