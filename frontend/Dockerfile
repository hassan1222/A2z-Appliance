# Use an official Node.js image as the base image
FROM node:20-alpine

# Set the working directory
WORKDIR /app

# Copy package.json and package-lock.json for dependency installation
COPY package.json package-lock.json ./

# Install dependencies
RUN npm install

# Copy the rest of the application code
COPY . .

# Build the Next.js application
RUN npm run build

# Expose the port the Next.js app runs on (default is 3000)
EXPOSE 3001

# Define the command to start the application
CMD ["npm", "run", "start"]
