# AWS deployment: cosycases.com

## Live setup

Verified with read-only AWS CLI calls on December 4, 2026:

| Resource | Value |
| --- | --- |
| Site | <https://cosycases.com> |
| AWS account | `650251705105` |
| S3 bucket | `cosy-case-landing` |
| S3 region | `us-east-2` |
| Origin | `cosy-case-landing.s3.us-east-2.amazonaws.com` |
| CloudFront distribution | `ERF7UQ8R48KAX` |
| CloudFront hostname | `dv9x89pxivg7j.cloudfront.net` |
| Origin Access Control | `E5KGOJ4V0PVB4` |
| Route 53 zone | `Z08760282FTQ4QR6DH3HN` |

S3 blocks all public access; the bucket policy permits reads only from this
CloudFront distribution. It uses a REST origin, not S3 website hosting.
CloudFront serves `index.html` at the root, redirects HTTP to HTTPS, uses a
`us-east-1` ACM certificate, and has WAF enabled. Route 53 apex `A`/`AAAA` aliases
point to the distribution.

The live viewer-request function, `rewriteToIndex`, rewrites extensionless paths
such as `/faq` and `/faq/` to `/faq/index.html`; paths containing a dot are left
alone. Keep it: this is a multi-page Next.js static export, unlike BandStalker's
single-page `site/` upload. `next.config.ts` uses `output: "export"` and
`trailingSlash: true`, producing `out/`.

CloudFront currently converts origin 403/404 responses to `/index.html` with
HTTP 200 (10-second error cache). A 200 alone does **not** prove a route or asset
exists. This is existing behavior, not a recommendation to add it elsewhere.

## Deploy an update

Run from the repo root in **Bash**, with Node/npm, AWS CLI v2, and `curl`.
Only deploy when the user requests publication; reading this guide is not
authorization to publish. Do not recreate infrastructure, change DNS, edit WAF,
or republish the CloudFront function for a routine content update.

The default credentials authenticated as **root** during inspection. Select an
approved IAM deployment profile instead; no CosyCase-specific IAM profile was
verified. Routine permissions need bucket listing/object uploads and CloudFront
distribution lookup/invalidation access, not DNS or infrastructure writes.

Run all blocks in the same shell:

```bash
set -euo pipefail
export AWS_PROFILE=your-deploy-profile AWS_PAGER=""
test "$(aws sts get-caller-identity --region us-east-1 --query Account --output text)" = 650251705105
domain=cosycases.com
bucket=cosy-case-landing
dist_id=ERF7UQ8R48KAX
test "$(aws cloudfront get-distribution --region us-east-1 --id "$dist_id" \
  --query 'Distribution.DistributionConfig.Aliases.Items[0]' --output text)" = "$domain"
```

### 1. Build and preview

```bash
npm ci
npm run lint
npm test
npm run build
npm run check:export
aws s3 sync out/ "s3://$bucket/" --region us-east-2 \
  --cache-control 'public,max-age=300' --dryrun
```

The export check verifies that sitemap URLs resolve to their own indexable HTML
and that the homepage CSS was compiled. Review the dry run. Upload the
**contents of `out/`**, not `src/`, `public/`,
`.next/`, or the repository. Never upload credentials or local environment files.
Do not use `--delete` by default: old hashed assets may still be referenced by
cached pages or open tabs. Removing stale files is a separate, reviewed operation.

### 2. Publish and invalidate

```bash
test -f out/index.html
aws s3 sync out/ "s3://$bucket/" --region us-east-2 \
  --cache-control 'public,max-age=300'
invalidation=$(aws cloudfront create-invalidation --region us-east-1 \
  --distribution-id "$dist_id" --paths '/*' --query Invalidation.Id --output text)
aws cloudfront wait invalidation-completed --region us-east-1 \
  --distribution-id "$dist_id" --id "$invalidation"
```

As in BandStalker's deployment guide, use short cache lifetimes for mutable
filenames. `sync` applies the cache header only to uploaded objects; it does not
change unchanged objects' metadata.

### 3. Verify

```bash
curl -fsS "https://$domain/" | grep -oE '<title([[:space:]][^>]*)?>CosyCase[^<]*</title>'
curl -fsS "https://$domain/faq/" | grep -oE '<link[^>]*rel="canonical"[^>]*>' \
  | grep -F "href=\"https://$domain/faq/\""
curl -fsS "https://$domain/robots.txt"
curl -fsSI "https://$domain/og-image.png"
curl -sSI "http://$domain/"
```

The title check allows attributes added by Next.js. The FAQ check requires its
own canonical tag so the homepage fallback cannot pass. Confirm that `robots.txt`
is text, the OG image is `image/png`, and HTTP redirects to HTTPS.
Also check any changed page's content and referenced assets, including a hashed
JS/CSS URL from the deployed HTML when application code changed.

If the distribution ID ever changes, discover it by alias and inspect the
result before updating this guide:

```bash
aws cloudfront list-distributions --region us-east-1 \
  --query "DistributionList.Items[?Aliases.Items && contains(Aliases.Items, 'cosycases.com')].{Id:Id,Host:DomainName}" \
  --output json
```
