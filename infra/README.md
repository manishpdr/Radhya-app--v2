# AWS deployment

This CloudFormation stack hosts the Vite app in a private S3 bucket behind
CloudFront and creates a CodePipeline that builds and deploys changes from
GitHub.

## Prerequisites

- An AWS account with permission to create CloudFormation, IAM, S3, CloudFront,
  CodeBuild, CodePipeline, and CodeConnections resources.
- A GitHub repository containing this app.
- An AWS CodeConnections connection to GitHub that has been authorized. Create
  it in the AWS Developer Tools console and complete the GitHub installation
  flow before creating the stack.
- AWS CLI configured for the account and region where you want the pipeline.

## Create the stack

From the project root, replace the connection ARN and repository with your
values:

```powershell
aws cloudformation deploy `
  --template-file infra/aws-pipeline.yaml `
  --stack-name radhya-static-site `
  --capabilities CAPABILITY_IAM `
  --parameter-overrides `
    GitHubConnectionArn=arn:aws:codeconnections:REGION:ACCOUNT_ID:connection/CONNECTION_ID `
    FullRepositoryId=OWNER/REPOSITORY `
    BranchName=main
```

The first pipeline execution starts after the stack is created. The stack
outputs `SiteUrl` for the CloudFront-hosted app and `PipelineName`. Commits to
the configured GitHub branch trigger subsequent deployments.

To change the source branch or repository later, update the stack parameters.
To remove the deployment, delete the CloudFormation stack. CloudFormation
retains no buckets by default, so empty the site and artifact buckets first if
they contain objects.
