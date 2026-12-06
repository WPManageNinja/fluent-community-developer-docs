---
title: BunnyCDN
description: Store FluentCommunity Pro uploads in a BunnyCDN storage zone and serve them from a pull zone URL.
outline: [2, 3]
---

# BunnyCDN <span class="pro-badge">PRO</span>

## Introduction

The `bunny_cdn` driver uploads each portal file to a Bunny storage zone through Bunny's Storage API. Members then load the file from a CDN URL that you give, usually a pull zone connected to the storage zone.

For example, a community stores its uploads in a storage zone named `community-media` in New York and serves them from `https://community-media.b-cdn.net`. Read [Cloud Storage](/guides/cloud-storage/) first for how saving, strict mode and provider changes work.

## What You Need From Bunny

Set these up in the Bunny dashboard. The steps are Bunny's, so check its docs if a screen differs:

1. A storage zone, for example `community-media`. Note its primary region.
2. The storage zone's password, from its FTP and API access page. FluentCommunity sends it as the `AccessKey` header of the Storage API. Your account API key does not work here.
3. A pull zone connected to the storage zone. Its hostname is the **public URL**.

## Admin Fields

In **Settings > Features & Addons > Media Module > Configure**, choose **BunnyCDN** and fill in:

| Field | Setting | Value |
| --- | --- | --- |
| BunnyCDN API Key | `access_key` | The storage zone password |
| BunnyCDN Storage Zone Name | `bucket` | `community-media` |
| Primary Storage Region | `s3_endpoint` | The storage zone's region, for example **New York, US** |
| BunnyCDN Public URL | `public_url` | `https://community-media.b-cdn.net` |

The region list stores the Storage API host for the region. For example, **New York, US** stores `ny.storage.bunnycdn.com` and **Falkenstein, DE** stores `storage.bunnycdn.com`.

Bunny has no sub-folder setting. Every file goes to the root of the storage zone. A `FLUENT_COMMUNITY_CLOUD_STORAGE_SUB_FOLDER` constant is ignored for Bunny.

## Setting Up in wp-config.php

The same settings as constants. `FLUENT_COMMUNITY_CLOUD_STORAGE_S3_REGION` takes the Storage API host:

```php
define('FLUENT_COMMUNITY_CLOUD_STORAGE', 'bunny_cdn');
define('FLUENT_COMMUNITY_CLOUD_STORAGE_ACCESS_KEY', 'your-storage-zone-password');
define('FLUENT_COMMUNITY_CLOUD_STORAGE_BUCKET', 'community-media');
define('FLUENT_COMMUNITY_CLOUD_STORAGE_S3_REGION', 'ny.storage.bunnycdn.com');
define('FLUENT_COMMUNITY_CLOUD_STORAGE_PUBLIC_URL', 'https://community-media.b-cdn.net');
```

The admin form removes a trailing slash from the public URL. A constant is used as written, so leave the slash off.

## How Files Are Stored

The driver sends files to `https://<region host>/<storage zone>/<file name>`, for example `https://ny.storage.bunnycdn.com/community-media/photo.webp`. The same address deletes the file later. Each file's public URL is the public URL, a slash and the file name.

Bunny files have no signed URLs. Where FluentCommunity asks for one, such as a Pro Document Library download, it uses the public URL.

## Debugging

If uploads still go to `/wp-content/uploads/`, the password, storage zone name or region is empty.

If every upload fails with "Public URL not set", the public URL is empty. This can happen only with constants, because the admin form requires it.

If the admin save fails with "Error connecting to BunnyCDN", check that the password is the storage zone password and that the region matches the zone's primary region.
