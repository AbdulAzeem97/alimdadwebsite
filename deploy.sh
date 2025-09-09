#!/bin/bash

# AL IMDAD TRAVELS - Deployment Script for Hostinger
# This script automates the build and deployment process

echo "🚀 Starting deployment process for AL IMDAD TRAVELS..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    print_error "Node.js is not installed. Please install Node.js first."
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    print_error "npm is not installed. Please install npm first."
    exit 1
fi

print_status "Node.js version: $(node --version)"
print_status "npm version: $(npm --version)"

# Install dependencies
print_status "Installing dependencies..."
if npm install; then
    print_success "Dependencies installed successfully"
else
    print_error "Failed to install dependencies"
    exit 1
fi

# Run linting
print_status "Running linting..."
if npm run lint; then
    print_success "Linting passed"
else
    print_warning "Linting failed, but continuing with build"
fi

# Build the project
print_status "Building project for production..."
if npm run build; then
    print_success "Build completed successfully"
else
    print_error "Build failed"
    exit 1
fi

# Check if dist folder exists
if [ ! -d "dist" ]; then
    print_error "dist folder not found. Build may have failed."
    exit 1
fi

# Create deployment package
print_status "Creating deployment package..."
DEPLOY_DIR="deployment-$(date +%Y%m%d-%H%M%S)"
mkdir -p "$DEPLOY_DIR"
cp -r dist/* "$DEPLOY_DIR/"

# Create deployment info file
cat > "$DEPLOY_DIR/DEPLOYMENT_INFO.txt" << EOF
AL IMDAD TRAVELS - Deployment Package
Generated on: $(date)
Build version: $(git rev-parse --short HEAD 2>/dev/null || echo "unknown")
Node version: $(node --version)
npm version: $(npm --version)

Deployment Instructions:
1. Upload all contents of this folder to your Hostinger public_html directory
2. Ensure index.html is in the root directory
3. Test the website functionality
4. Update DNS if needed

Files included:
- index.html (main entry point)
- assets/ (CSS, JS, images)
- videos/ (background videos)

Contact: info@alimdadtravels.com
Phone: +92 21 111 800 600
EOF

print_success "Deployment package created: $DEPLOY_DIR"

# Show deployment instructions
echo ""
print_status "📋 Deployment Instructions:"
echo "1. Upload all contents from '$DEPLOY_DIR' to your Hostinger public_html directory"
echo "2. Ensure index.html is in the root directory"
echo "3. Test the website functionality"
echo "4. Update DNS if needed"
echo ""
print_status "📁 Files to upload:"
ls -la "$DEPLOY_DIR"

# Optional: Create zip file
read -p "Do you want to create a zip file for easy upload? (y/n): " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    print_status "Creating zip file..."
    zip -r "$DEPLOY_DIR.zip" "$DEPLOY_DIR"
    print_success "Zip file created: $DEPLOY_DIR.zip"
fi

echo ""
print_success "🎉 Deployment package ready!"
print_status "Next steps:"
echo "1. Upload files to Hostinger"
echo "2. Test website functionality"
echo "3. Update contact information if needed"
echo ""
print_status "For support: info@alimdadtravels.com"

