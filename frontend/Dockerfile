# Use Node.js as the base image
FROM node:18
# Set the working directory in the container
WORKDIR /app
# Copy package.json and package-lock.json to the working directory
COPY package*.json ./
# Install app dependencies
RUN npm install
# Copy the rest of the app's source code
COPY . .
# Set the Node.js memory limit
ENV NODE_OPTIONS=--max_old_space_size=4096
# Build the app for production
RUN npm run build
# Use a lightweight web server to serve the static files
RUN npm install -g serve
# Expose the port the app runs on
EXPOSE 3001
# Start the app and listen on port 3001
CMD ["serve", "-s", "build", "-l", "3001"]
