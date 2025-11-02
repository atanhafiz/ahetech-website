#!/bin/bash

# Quick HTML verification script
# Usage: ./scripts/verify-html.sh [url]
# Default: https://ahetech.netlify.app

SITE_URL=${1:-"https://ahetech.netlify.app"}

echo "🔍 Verifying HTML metadata for: $SITE_URL"
echo ""

# Check OG tags
echo "📊 Open Graph Tags:"
curl -sL "$SITE_URL" | grep -o 'property="og:[^"]*"[^>]*>' | head -5
echo ""

# Check Twitter tags
echo "🐦 Twitter Card Tags:"
curl -sL "$SITE_URL" | grep -o 'name="twitter:[^"]*"[^>]*>' | head -3
echo ""

# Check structured data
echo "📋 Structured Data (JSON-LD):"
curl -sL "$SITE_URL" | grep -A 5 'application/ld+json' | head -10
echo ""

# Check sitemap reference
echo "🗺️  Sitemap:"
curl -sL "$SITE_URL/sitemap.xml" | head -20
echo ""

# Check robots.txt
echo "🤖 Robots.txt:"
curl -sL "$SITE_URL/robots.txt"
echo ""

echo "✅ Verification complete!"
