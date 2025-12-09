import * as cdk from 'aws-cdk-lib/core';
import { Construct } from 'constructs';
import * as s3 from 'aws-cdk-lib/aws-s3'

export class S3ProCdkStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    const bucket = new s3.Bucket(this,'my-aws-akbucket',{
      versioned:true,
      removalPolicy:cdk.RemovalPolicy.DESTROY,
      autoDeleteObjects:true,
    });
    new cdk.CfnOutput(this,'opbucket',{
      value:bucket.bucketName,
    })

       
     
  }
}
