---
title: Cloudflare R2
description: Store FluentCommunity Pro uploads in a Cloudflare R2 bucket and serve them from its public URL.
outline: [2, 3]
---

# Cloudflare R2 <span class="pro-badge">PRO</span>

## Introduction

The `cloudflare_r2` driver uploads each portal file to an R2 bucket through R2's S3-compatible API. Members then load the file from the bucket's public URL. The admin form marks R2 as the recommended provider.

For example, a community stores its uploads in a bucket named `community-media` and serves them from `https://media.example.com`. This page uses that bucket throughout. Read [Cloud Storage](/guides/cloud-storage/) first for how saving, strict mode and provider changes work.

## What You Need From Cloudflare

Create these in the Cloudflare dashboard. The steps are Cloudflare's, so check its R2 docs if a screen differs:

1. An R2 bucket, for example `community-media`.
2. Public access for the bucket: a custom domain or the `r2.dev` URL. This is the **public URL**. FluentCommunity links every file to it, so members' browsers must be able to read it.
3. An R2 API token with read and write access to the bucket. It gives you an **access key ID** and a **secret access key**.
4. Your account's S3 API endpoint, `https://<account-id>.r2.cloudflarestorage.com`.

## Admin Fields

In **Settings > Features & Addons > Media Module > Configure**, choose **Cloudflare R2 (Recommended)** and fill in:

| Field | Setting | Value |
| --- | --- | --- |
| Cloudflare Access Key | `access_key` | The token's access key ID |
| Cloudflare Secret Key | `secret_key` | The token's secret access key |
| Cloudflare Bucket Public URL | `public_url` | `https://media.example.com`, without a trailing slash |
| Cloudflare Endpoint URL | `endpoint_url` | `https://<account-id>.r2.cloudflarestorage.com/community-media` |
| Bucket Sub-Folder (Optional) | `sub_folder` | A folder inside the bucket, such as `portal-media` |

The endpoint URL must end with the bucket name. FluentCommunity reads the bucket from the last part of the URL and the API host from the part before it. Without the bucket name, the save fails with "Could not connect to the remote storage service".

FluentCommunity builds each file's URL as the public URL, a slash, the sub-folder and the file name. A trailing slash on the public URL gives a double slash, so leave it off.

## Setting Up in wp-config.php

The same settings as constants:

```php
define('FLUENT_COMMUNITY_CLOUD_STORAGE', 'cloudflare_r2');
define('FLUENT_COMMUNITY_CLOUD_STORAGE_ACCESS_KEY', 'your-access-key-id');
define('FLUENT_COMMUNITY_CLOUD_STORAGE_SECRET_KEY', 'your-secret-access-key');
define('FLUENT_COMMUNITY_CLOUD_STORAGE_ENDPOINT_URL', 'https://your-account-id.r2.cloudflarestorage.com/community-media');
define('FLUENT_COMMUNITY_CLOUD_STORAGE_PUBLIC_URL', 'https://media.example.com');
define('FLUENT_COMMUNITY_CLOUD_STORAGE_SUB_FOLDER', 'portal-media');
```

Instead of `ENDPOINT_URL`, you can give the account ID and the bucket. FluentCommunity then builds the endpoint URL from them:

```php
define('FLUENT_COMMUNITY_CLOUD_STORAGE_ACCOUNT_ID', 'your-account-id');
define('FLUENT_COMMUNITY_CLOUD_STORAGE_BUCKET', 'community-media');
```

## Debugging

If uploads still go to `/wp-content/uploads/`, a required setting is missing. Check that the access key, secret key, public URL and endpoint URL are set. Check that the endpoint URL ends in the bucket name.

If an uploaded image is broken but its URL starts with your public URL, the file reached R2 and the bucket is not public. Check the custom domain or `r2.dev` access in Cloudflare.
