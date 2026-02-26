#!/bin/bash

# Task Board Deployment Script
# This script builds and deploys the task board to a production environment

echo "🚀 Starting Task Board deployment..."

# Build the application
echo "📦 Building Next.js application..."
npm run build

# Check if build succeeded
if [ $? -ne 0 ]; then
    echo "❌ Build failed!"
    exit 1
fi

echo "✅ Build successful!"

# Start the production server
echo "🌐 Starting production server on port 3000..."
npm start
