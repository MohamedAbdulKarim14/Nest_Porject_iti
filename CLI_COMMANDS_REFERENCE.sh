#!/bin/bash

# ============================================================================
# Tasks REST API - NestJS CLI Commands Reference
# ============================================================================
# This file documents all NestJS CLI commands used to scaffold this project
# ============================================================================

# ============================================================================
# SECTION 1: PROJECT CREATION
# ============================================================================

# Install NestJS CLI globally (do this once on your machine)
npm install -g @nestjs/cli

# Create a fresh NestJS project (for reference - already done in this project)
nest new tasks-api

# Check NestJS CLI version
nest --version

# ============================================================================
# SECTION 2: MODULE GENERATION
# ============================================================================

# Generate TasksModule
nest generate module tasks
# Short form:
nest g mo tasks

# Generate StatusModule
nest generate module status
# Short form:
nest g mo status

# Generate common module for shared types
nest generate module common
# Short form:
nest g mo common

# ============================================================================
# SECTION 3: SERVICE GENERATION
# ============================================================================

# Generate TasksService (without unit test spec)
nest generate service tasks --no-spec
# Short form:
nest g s tasks --no-spec

# Generate StatusService (without unit test spec)
nest generate service status --no-spec
# Short form:
nest g s status --no-spec

# Generate TasksService (with unit test spec - default)
nest generate service tasks
# Short form:
nest g s tasks

# ============================================================================
# SECTION 4: CONTROLLER GENERATION
# ============================================================================

# Generate TasksController (without unit test spec)
nest generate controller tasks --no-spec
# Short form:
nest g c tasks --no-spec

# Generate TasksController (with unit test spec - default)
nest generate controller tasks
# Short form:
nest g c tasks

# ============================================================================
# SECTION 5: DEVELOPMENT SERVER
# ============================================================================

# Start development server (with auto-reload)
npm run start:dev

# Start development server with debugging enabled
npm run start:debug

# Start production-optimized build
npm run start:prod

# Start without watch mode
npm start

# ============================================================================
# SECTION 6: BUILD COMMANDS
# ============================================================================

# Build the project
npm run build

# Build with source maps (for debugging)
npm run build -- --sourceMap

# Build and watch for changes
npm run build -- --watch

# ============================================================================
# SECTION 7: TESTING
# ============================================================================

# Run all unit tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage report
npm run test:cov

# Run specific test file
npm test -- src/tasks/tasks.spec.ts

# Run tests with debugging
npm run test:debug

# Run e2e tests
npm run test:e2e

# Run e2e tests in watch mode
npm run test:e2e -- --watch

# ============================================================================
# SECTION 8: CODE QUALITY
# ============================================================================

# Format code with Prettier
npm run format

# Lint code with ESLint
npm run lint

# Lint and fix issues automatically
npm run lint -- --fix

# ============================================================================
# SECTION 9: DETAILED GENERATION WITH OPTIONS
# ============================================================================

# Generate module with specific path
nest generate module src/features/tasks
# Short form:
nest g mo src/features/tasks

# Generate service with dry-run (preview without creating)
nest generate service tasks --dry-run
# Short form:
nest g s tasks --dry-run

# Generate controller with specific decorator
nest generate controller tasks --flat
# (--flat: don't create folder, put file in current directory)

# Generate with all defaults (with spec file)
nest generate resource tasks
# Short form:
nest g res tasks

# Generate resource (module + controller + service) with spec files
nest generate resource tasks
# This creates:
# - tasks.module.ts
# - tasks.controller.ts
# - tasks.service.ts
# - tasks.controller.spec.ts
# - tasks.service.spec.ts

# ============================================================================
# SECTION 10: UTILITY COMMANDS
# ============================================================================

# Display all available schematics
nest generate --help
# or
nest g --help

# Display available options for specific schematic
nest generate module --help
nest generate service --help
nest generate controller --help

# Display NestJS info (versions, platform details)
nest info

# Check NestJS CLI version
nest --version

# ============================================================================
# SECTION 11: EXAMPLE: CREATING A COMPLETE FEATURE MODULE FROM SCRATCH
# ============================================================================

# Step 1: Create the module
nest generate module comments

# Step 2: Create the service
nest generate service comments --no-spec

# Step 3: Create the controller
nest generate controller comments --no-spec

# Step 4: Create shared interfaces in common module
# (Manual step - create src/common/interfaces/comment.interface.ts)

# Step 5: Run development server to test
npm run start:dev

# ============================================================================
# SECTION 12: GIT OPERATIONS (if using version control)
# ============================================================================

# Initialize git repository
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: NestJS Tasks API with modules architecture"

# Add remote repository
git remote add origin <your-repo-url>

# Push to remote
git push -u origin main

# ============================================================================
# SECTION 13: PACKAGE MANAGEMENT
# ============================================================================

# Install all dependencies
npm install

# Install specific package
npm install package-name

# Install and save as dev dependency
npm install --save-dev package-name

# Update all packages
npm update

# Check outdated packages
npm outdated

# Remove unused packages
npm prune

# ============================================================================
# SECTION 14: PRODUCTION DEPLOYMENT WORKFLOW
# ============================================================================

# 1. Format code
npm run format

# 2. Lint code
npm run lint

# 3. Run tests
npm test
npm run test:e2e

# 4. Build project
npm run build

# 5. Start production server
npm run start:prod

# ============================================================================
# SECTION 15: TROUBLESHOOTING COMMANDS
# ============================================================================

# Clear npm cache
npm cache clean --force

# Remove node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Clear Jest cache (useful for tests)
npm test -- --clearCache

# View global npm packages installed
npm list -g --depth=0

# ============================================================================
# SECTION 16: DOCKER COMMANDS (Optional)
# ============================================================================

# Build Docker image
docker build -t tasks-api:latest .

# Run Docker container
docker run -p 3000:3000 tasks-api:latest

# ============================================================================
# NOTES FOR DEVELOPERS
# ============================================================================

# 1. Always use --no-spec flag during rapid development to avoid
#    creating test files immediately
#
# 2. Use 'short form' commands (g mo, g s, g c) to save time
#
# 3. The complete flow for creating a module:
#    nest g mo feature
#    nest g s feature --no-spec
#    nest g c feature --no-spec
#
# 4. Use 'nest generate resource' for complete CRUD scaffold:
#    nest g res tasks
#    (Creates module + controller + service + DTOs + specs)
#
# 5. Always run 'npm test' before pushing to repository
#
# 6. Use --dry-run to preview changes before applying:
#    nest generate service newservice --dry-run
#
# ============================================================================
