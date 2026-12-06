---
title: Amazon S3
description: Store FluentCommunity Pro uploads in an Amazon S3 bucket and serve them from the bucket's S3 URL.
outline: [2, 3]
---

# Amazon S3 <span class="pro-badge">PRO</span>

## Introduction

The `amazon_s3` driver uploads each portal file to an S3 bucket. Members then load the file straight from S3, at `https://<bucket>.<location host>/<file>`. S3 has no separate public URL setting.

For example, a community stores its uploads in a bucket named `community-media` in US East (N. Virginia). Its files get URLs such as `https://community-media.s3-us-east-1.amazonaws.com/portal-media/photo.webp`. Read [Cloud Storage](/guides/cloud-storage/) first for how saving, strict mode and provider changes work.

## What You Need From AWS

Set these up in the AWS console. The steps are Amazon's, so check its S3 docs if a screen differs:

1. A bucket, for example `community-media`.
2. Public reads for uploaded files. FluentCommunity uploads each file with the `public-read` ACL and links to it directly. So the bucket must accept ACLs (Object Ownership set to allow ACLs), and Block Public Access must not block public ACLs.
3. An IAM user or access key that can list the bucket and put and delete objects in it. You need its **access key ID** and **secret access key**.

## Admin Fields

In **Settings > Features & Addons > Media Module > Configure**, choose **Amazon S3** and fill in:

| Field | Setting | Value |
| --- | --- | --- |
| Amazon S3 Access Key | `access_key` | The access key ID |
| Amazon S3 Secret Key | `secret_key` | The secret access key |
| Amazon S3 Bucket Name | `bucket` | `community-media` |
| Amazon S3 Location | `s3_endpoint` | The bucket's region, for example **US East (N. Virginia)** |
| Bucket Sub-Folder (Optional) | `sub_folder` | A folder inside the bucket, such as `portal-media` |

The location list stores a host name, not a region code. For example, **US East (N. Virginia)** stores `s3-us-east-1.amazonaws.com`, and **Global** stores `s3.amazonaws.com`. Pro adds the list through the [`fluent_community/storage_settings_response`](/hooks/filters/settings#fluent-community-storage-settings-response) filter.

## Setting Up in wp-config.php

The same settings as constants. `FLUENT_COMMUNITY_CLOUD_STORAGE_S3_REGION` takes a location host from the list, not a region code:

```php
define('FLUENT_COMMUNITY_CLOUD_STORAGE', 'amazon_s3');
define('FLUENT_COMMUNITY_CLOUD_STORAGE_ACCESS_KEY', 'your-access-key-id');
define('FLUENT_COMMUNITY_CLOUD_STORAGE_SECRET_KEY', 'your-secret-access-key');
define('FLUENT_COMMUNITY_CLOUD_STORAGE_BUCKET', 'community-media');
define('FLUENT_COMMUNITY_CLOUD_STORAGE_S3_REGION', 's3-us-east-1.amazonaws.com');
define('FLUENT_COMMUNITY_CLOUD_STORAGE_SUB_FOLDER', 'portal-media');
```

### How the Endpoint and Region Are Chosen

The S3 driver works out the API host (the endpoint) and the signing region in this order:

1. The endpoint is `FLUENT_COMMUNITY_CLOUD_STORAGE_ENDPOINT` if you define it. Otherwise it is the location (`s3_endpoint`).
2. If both are empty, the endpoint is `s3-<region>.amazonaws.com` when `FLUENT_COMMUNITY_CLOUD_STORAGE_REGION` is defined, else `s3.amazonaws.com`.
3. The region is `FLUENT_COMMUNITY_CLOUD_STORAGE_REGION` if you define it. Otherwise FluentCommunity reads it from the endpoint: the first label after `s3-`, so `s3-eu-west-1.amazonaws.com` gives `eu-west-1`.

These two constants work with both setup methods. Define them only when the location list does not fit your bucket:

```php
define('FLUENT_COMMUNITY_CLOUD_STORAGE_ENDPOINT', 's3-eu-west-1.amazonaws.com');
define('FLUENT_COMMUNITY_CLOUD_STORAGE_REGION', 'eu-west-1');
```

The endpoint also forms each file's public URL, so it must be a host that serves the bucket over HTTPS.

## Debugging

If the admin save fails with an S3 error, check the key's permissions and that the location matches the bucket's region.

If an uploaded image is broken but its URL starts with `https://community-media.s3-`, the file reached S3 and S3 refuses to serve it publicly. Check the bucket's Object Ownership and Block Public Access settings.

If the upload itself fails with an error about ACLs, the bucket does not accept ACLs. Change Object Ownership to allow them.
