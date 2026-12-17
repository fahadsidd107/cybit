import {defineConfig} from '@playwright/test'
export default defineConfig({testDir:'tests',testMatch:'**/*.spec.ts',workers:1,timeout:120000,use:{baseURL:'http://127.0.0.1:3117',channel:'chrome',trace:'off',reducedMotion:'reduce'}})
