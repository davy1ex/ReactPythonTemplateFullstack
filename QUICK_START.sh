#!/bin/bash

# Quick Start Script for Docker Development Environment

echo "🚀 Starting Docker Development Environment..."
echo ""

cd docker

# Stop any running containers
echo "📦 Stopping existing containers..."
docker-compose down

# Start containers with live logs
echo "🔨 Building and starting containers..."
echo "💡 TIP: Press Ctrl+C to stop viewing logs (containers keep running)"
echo ""

docker-compose up --build

# If you want to run in background instead, use:
# docker-compose up --build -d
# docker-compose logs -f



