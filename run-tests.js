#!/usr/bin/env node

const { spawn } = require('child_process');
const path = require('path');

console.log('🚀 Starting DREI Test Environment...');

// Start the Vite dev server
const viteProcess = spawn('npx', ['vite', '--port', '3000'], {
    cwd: process.cwd(),
    stdio: 'inherit',
    shell: true
});

console.log('📦 Vite dev server starting on port 3000...');

// Wait a bit for Vite to start
setTimeout(() => {
    console.log('🧪 Running WebdriverIO tests...');

    // Run WebdriverIO tests
    const wdioProcess = spawn('npx', ['wdio', 'run', 'wdio.conf.js'], {
        cwd: process.cwd(),
        stdio: 'inherit',
        shell: true
    });

    wdioProcess.on('close', (code) => {
        console.log(`✅ Tests completed with exit code: ${code}`);
        viteProcess.kill();
        process.exit(code);
    });

    wdioProcess.on('error', (error) => {
        console.error('❌ Test execution failed:', error);
        viteProcess.kill();
        process.exit(1);
    });
}, 3000);

// Handle process termination
process.on('SIGINT', () => {
    console.log('\n🛑 Stopping test environment...');
    viteProcess.kill();
    process.exit(0);
});