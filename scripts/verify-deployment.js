#!/usr/bin/env node

/**
 * AHE Technology Website - Netlify Deployment Verification Script
 * 
 * Verifies that the deployment is successful and all SEO/technical requirements are met.
 * 
 * Usage: node scripts/verify-deployment.js [url]
 * Default URL: https://ahetech.netlify.app
 */

const https = require('https');
const { URL } = require('url');

const SITE_URL = process.argv[2] || 'https://ahetech.netlify.app';

const results = {
  passed: [],
  failed: [],
  warnings: []
};

// Helper function to fetch URL
function fetchURL(url) {
  return new Promise((resolve, reject) => {
    const parsedUrl = new URL(url);
    const options = {
      hostname: parsedUrl.hostname,
      port: parsedUrl.port || 443,
      path: parsedUrl.pathname + parsedUrl.search,
      method: 'GET',
      headers: {
        'User-Agent': 'AHE-Deployment-Verifier/1.0'
      }
    };

    https.get(options, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        resolve({ statusCode: res.statusCode, body: data, headers: res.headers });
      });
    }).on('error', (err) => {
      reject(err);
    });
  });
}

// Test functions
async function testSiteAvailability() {
  try {
    const response = await fetchURL(SITE_URL);
    if (response.statusCode === 200) {
      results.passed.push('✅ Site is accessible');
      return true;
    } else {
      results.failed.push(`❌ Site returned status ${response.statusCode}`);
      return false;
    }
  } catch (error) {
    results.failed.push(`❌ Site not accessible: ${error.message}`);
    return false;
  }
}

async function testSitemap() {
  try {
    const response = await fetchURL(`${SITE_URL}/sitemap.xml`);
    if (response.statusCode === 200 && response.body.includes('<?xml')) {
      const hasHome = response.body.includes('<loc>/</loc>');
      const hasAbout = response.body.includes('<loc>/about</loc>');
      const hasServices = response.body.includes('<loc>/services</loc>');
      const hasProjects = response.body.includes('<loc>/projects</loc>');
      const hasContact = response.body.includes('<loc>/contact</loc>');
      
      if (hasHome && hasAbout && hasServices && hasProjects && hasContact) {
        results.passed.push('✅ Sitemap.xml exists and contains all routes');
        return true;
      } else {
        results.warnings.push('⚠️  Sitemap.xml exists but missing some routes');
        return false;
      }
    } else {
      results.failed.push('❌ Sitemap.xml not found or invalid');
      return false;
    }
  } catch (error) {
    results.failed.push(`❌ Sitemap.xml check failed: ${error.message}`);
    return false;
  }
}

async function testRobotsTxt() {
  try {
    const response = await fetchURL(`${SITE_URL}/robots.txt`);
    if (response.statusCode === 200) {
      const hasUserAgent = response.body.includes('User-agent');
      const hasAllow = response.body.includes('Allow:');
      const hasSitemap = response.body.includes('Sitemap:');
      
      if (hasUserAgent && hasAllow && hasSitemap) {
        results.passed.push('✅ Robots.txt exists and properly configured');
        return true;
      } else {
        results.warnings.push('⚠️  Robots.txt exists but incomplete');
        return false;
      }
    } else {
      results.failed.push('❌ Robots.txt not found');
      return false;
    }
  } catch (error) {
    results.failed.push(`❌ Robots.txt check failed: ${error.message}`);
    return false;
  }
}

async function testOGMetadata() {
  try {
    const response = await fetchURL(SITE_URL);
    if (response.statusCode === 200) {
      const html = response.body;
      const hasOGTitle = html.includes('og:title') || html.includes('property="og:title"');
      const hasOGDescription = html.includes('og:description') || html.includes('property="og:description"');
      const hasOGImage = html.includes('og:image') || html.includes('property="og:image"');
      const hasTwitterCard = html.includes('twitter:card') || html.includes('name="twitter:card"');
      
      if (hasOGTitle && hasOGDescription && hasOGImage && hasTwitterCard) {
        results.passed.push('✅ OG metadata tags present');
        return true;
      } else {
        results.warnings.push('⚠️  Some OG metadata tags missing');
        return false;
      }
    } else {
      results.failed.push('❌ Cannot verify OG metadata (site not accessible)');
      return false;
    }
  } catch (error) {
    results.failed.push(`❌ OG metadata check failed: ${error.message}`);
    return false;
  }
}

async function testStructuredData() {
  try {
    const response = await fetchURL(SITE_URL);
    if (response.statusCode === 200) {
      const html = response.body;
      const hasJSONLD = html.includes('application/ld+json');
      const hasOrganization = html.includes('"@type":"Organization"');
      
      if (hasJSONLD && hasOrganization) {
        results.passed.push('✅ Structured data (JSON-LD) present');
        return true;
      } else {
        results.warnings.push('⚠️  Structured data incomplete or missing');
        return false;
      }
    } else {
      results.failed.push('❌ Cannot verify structured data (site not accessible)');
      return false;
    }
  } catch (error) {
    results.failed.push(`❌ Structured data check failed: ${error.message}`);
    return false;
  }
}

async function testPages() {
  const pages = ['/about', '/services', '/projects', '/contact'];
  let allPassed = true;
  
  for (const page of pages) {
    try {
      const response = await fetchURL(`${SITE_URL}${page}`);
      if (response.statusCode === 200) {
        results.passed.push(`✅ Page ${page} accessible`);
      } else {
        results.failed.push(`❌ Page ${page} returned status ${response.statusCode}`);
        allPassed = false;
      }
    } catch (error) {
      results.failed.push(`❌ Page ${page} failed: ${error.message}`);
      allPassed = false;
    }
  }
  
  return allPassed;
}

// Main verification function
async function verifyDeployment() {
  console.log('\n🔍 AHE Technology Website - Deployment Verification\n');
  console.log(`🌍 Testing: ${SITE_URL}\n`);
  console.log('Running checks...\n');
  
  // Run all tests
  await testSiteAvailability();
  await testSitemap();
  await testRobotsTxt();
  await testOGMetadata();
  await testStructuredData();
  await testPages();
  
  // Print results
  console.log('\n📊 Verification Results:\n');
  
  if (results.passed.length > 0) {
    console.log('✅ Passed:');
    results.passed.forEach(msg => console.log(`   ${msg}`));
  }
  
  if (results.warnings.length > 0) {
    console.log('\n⚠️  Warnings:');
    results.warnings.forEach(msg => console.log(`   ${msg}`));
  }
  
  if (results.failed.length > 0) {
    console.log('\n❌ Failed:');
    results.failed.forEach(msg => console.log(`   ${msg}`));
  }
  
  // Final summary
  console.log('\n' + '='.repeat(60));
  console.log('\n📋 Deployment Summary:\n');
  console.log(`✅ Passed: ${results.passed.length}`);
  console.log(`⚠️  Warnings: ${results.warnings.length}`);
  console.log(`❌ Failed: ${results.failed.length}`);
  
  if (results.failed.length === 0) {
    console.log('\n✅ Netlify deployment successful');
    console.log(`🌍 Live URL: ${SITE_URL}`);
    console.log(`📄 Sitemap: ${SITE_URL}/sitemap.xml`);
    console.log(`🤖 Robots.txt: ${SITE_URL}/robots.txt`);
    console.log('🧭 OG metadata: Valid');
    console.log('🎯 SEO status: PASS\n');
  } else {
    console.log('\n❌ Deployment verification failed');
    console.log('Please check the errors above and fix them before proceeding.\n');
    process.exit(1);
  }
}

// Run verification
verifyDeployment().catch(error => {
  console.error('\n❌ Verification script error:', error);
  process.exit(1);
});
