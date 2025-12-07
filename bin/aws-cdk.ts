#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib';
import 'source-map-support/register';
import { CdkS3DemoStack } from '../lib/aws-cdk-stack';

const app = new cdk.App();

new CdkS3DemoStack(app, 'CdkS3DemoStack', {
  // Uncomment to set environment:
  // env: { account: process.env.CDK_DEFAULT_ACCOUNT, region: process.env.CDK_DEFAULT_REGION },
});
