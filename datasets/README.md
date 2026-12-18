# CloudWise AI – Two-Month Sample Dataset

## Period
2026-10-01 through 2026-11-30 (two complete calendar months).

## Files
- `projects.json`: project master records.
- `budgets.json`: monthly budgets by project and cloud provider.
- `aws_billing.json`, `azure_billing.json`, `gcp_billing.json`: daily sample billing line items.
- `aws_resources.json`, `azure_resources.json`, `gcp_resources.json`: daily resource metrics.

## Important data notes
- All records are synthetic demonstration data, not downloaded from AWS, Azure or Google Cloud.
- The structures are inspired by common provider billing/monitoring concepts but are not exact raw API exports.
- Costs are illustrative USD amounts to simplify cross-cloud demo comparisons.
- `resourceId` and `projectId` are the join keys between billing, resources and projects.
- CPU, memory and storage metrics are daily sample snapshots. Object-storage resources do not have CPU or RAM metrics; those values are null.
- Do not describe this dataset as live cloud monitoring or actual provider billing.

## Suggested import order
1. `projects.json`
2. `budgets.json`
3. Billing files
4. Resource files

## Suggested MongoDB collections
`projects`, `budgets`, `billing_records`, `resource_metrics`

## Suggested indexes
- `projects`: unique index on `projectId`
- `budgets`: compound index on `projectId`, `provider`, `month`
- `billing_records`: compound index on `provider`, `billingDate`, `resourceId`
- `resource_metrics`: compound index on `provider`, `timestamp`, `resourceId`
