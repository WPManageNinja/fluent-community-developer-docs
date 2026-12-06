---
title: Cloud Storage
description: Store the files members upload on Cloudflare R2, Amazon S3 or BunnyCDN instead of the WordPress server, set from the admin or from wp-config.php.
outline: [2, 3]
---

# Cloud Storage <span class="pro-badge">PRO</span>

## Introduction

The Pro Cloud Storage module sends each file a member uploads in the portal to a remote storage service. It then deletes the copy on the WordPress server and links to the file at the provider. It supports Cloudflare R2, Amazon S3 and BunnyCDN.

For example, a community that shares many images in posts and comments can outgrow the disk of its web host. With R2 set up, each new image goes to a bucket named `community-media`, and the portal shows it from the bucket's public URL. A site that runs on several web servers needs this too, because a file on one server's disk is not on the others.

You set the storage in one of two places:

- In the portal admin: **Settings > Features & Addons > Media Module > Configure**.
- In `wp-config.php`, with `FLUENT_COMMUNITY_CLOUD_STORAGE_*` constants. Use this for a fleet of servers or a staging copy that must not touch the live bucket.

Each provider has its own page with its fields and constants:

| Provider | Driver key | Guide |
| --- | --- | --- |
| Cloudflare R2 | `cloudflare_r2` | [Cloudflare R2](/guides/cloud-storage/cloudflare-r2) |
| Amazon S3 | `amazon_s3` | [Amazon S3](/guides/cloud-storage/amazon-s3) |
| BunnyCDN | `bunny_cdn` | [BunnyCDN](/guides/cloud-storage/bunnycdn) |
| The WordPress server | `local` | The default. Files stay in the uploads folder. |

## Setting Up in the Admin

Only a super admin can open the storage form or save it. By default that is a user with the `manage_options` capability. The [`fluent_community/super_admin_capability`](/hooks/filters/permissions#fluent-community-super-admin-capability) filter changes the capability.

When you save a remote provider, FluentCommunity does these steps in order:

1. It checks that the provider's required fields are filled in (see [Required Settings](#required-settings)).
2. It tests the connection: it lists one file in the bucket or storage zone. If the test fails, the form shows the provider's error and saves nothing.
3. It encrypts the access key and secret key and stores the settings in the `fluent_community_storage_config` option.
4. It turns on the `cloud_storage` feature. Choosing **Server Storage** turns it off again.

The form never shows the saved keys again. It shows the placeholder `FCOM_ENCRYPTED_DATA_KEY` instead, and saving the placeholder keeps the stored key. If you change the provider, bucket, S3 location or R2 endpoint, enter both keys again: the save fails with "The storage location has changed" otherwise.

The same form is available over REST as [Get Storage Settings](/restapi/operations/admin/get-storage-settings) and [Save Storage Settings](/restapi/operations/admin/save-storage-settings).

## Setting Up in wp-config.php

Define `FLUENT_COMMUNITY_CLOUD_STORAGE` with a driver key, and FluentCommunity reads every storage setting from constants. For example, for R2:

```php
define('FLUENT_COMMUNITY_CLOUD_STORAGE', 'cloudflare_r2');
define('FLUENT_COMMUNITY_CLOUD_STORAGE_ACCESS_KEY', 'your-access-key-id');
define('FLUENT_COMMUNITY_CLOUD_STORAGE_SECRET_KEY', 'your-secret-access-key');
define('FLUENT_COMMUNITY_CLOUD_STORAGE_ENDPOINT_URL', 'https://your-account-id.r2.cloudflarestorage.com/community-media');
define('FLUENT_COMMUNITY_CLOUD_STORAGE_PUBLIC_URL', 'https://media.example.com');
```

Put the constants above the `/* That's all, stop editing! */` line. With `FLUENT_COMMUNITY_CLOUD_STORAGE` set:

- The admin form shows a notice that the settings come from `wp-config.php`, and a save request returns an error.
- The `cloud_storage` feature is always on.
- The saved admin settings are ignored, but not deleted.
- Nothing tests the connection. Upload a file to check it (see [Debugging](#debugging)).

Each constant fills one setting. Constants you leave out are empty:

| Constant | Setting | Used by |
| --- | --- | --- |
| `FLUENT_COMMUNITY_CLOUD_STORAGE` | `driver` | All |
| `FLUENT_COMMUNITY_CLOUD_STORAGE_ACCESS_KEY` | `access_key` | All |
| `FLUENT_COMMUNITY_CLOUD_STORAGE_SECRET_KEY` | `secret_key` | R2, S3 |
| `FLUENT_COMMUNITY_CLOUD_STORAGE_BUCKET` | `bucket` | S3, Bunny (storage zone name), R2 (only with `ACCOUNT_ID`) |
| `FLUENT_COMMUNITY_CLOUD_STORAGE_S3_REGION` | `s3_endpoint` | S3 (location host), Bunny (storage region host) |
| `FLUENT_COMMUNITY_CLOUD_STORAGE_ENDPOINT_URL` | `endpoint_url` | R2 |
| `FLUENT_COMMUNITY_CLOUD_STORAGE_ACCOUNT_ID` | `account_id` | R2 (builds `endpoint_url` when that is empty) |
| `FLUENT_COMMUNITY_CLOUD_STORAGE_PUBLIC_URL` | `public_url` | R2, Bunny |
| `FLUENT_COMMUNITY_CLOUD_STORAGE_SUB_FOLDER` | `sub_folder` | R2, S3 |

Despite its name, `FLUENT_COMMUNITY_CLOUD_STORAGE_S3_REGION` holds a host name such as `s3-us-east-1.amazonaws.com`, not a region code.

## Required Settings

The admin form checks the first column on save. FluentCommunity checks the second column on every upload, for both setup methods. If a setting in it is missing, uploads stay on the server (see [What Happens on Upload](#what-happens-on-upload)).

| Driver | Required to save in the admin | Required to upload |
| --- | --- | --- |
| `cloudflare_r2` | `access_key`, `secret_key`, `public_url` (a URL), `endpoint_url` (a URL) | The same, and `endpoint_url` must end in the bucket name |
| `amazon_s3` | `access_key`, `secret_key`, `bucket` | The same |
| `bunny_cdn` | `access_key`, `s3_endpoint`, `bucket`, `public_url` (a URL) | The same. Without `public_url`, each upload fails |

## What Happens on Upload

FluentCommunity first saves an upload to the uploads folder, as usual. With the `cloud_storage` feature on, the module then:

1. Sends the file to the provider. On R2 and S3, it asks for the `public-read` ACL.
2. Stores the file's location with a prefix that names the provider (`r2://`, `s3://` or `bunny://`) and its public URL.
3. Deletes the copy in the uploads folder.

The result depends on what goes wrong:

- If the settings are incomplete, so no connection can be built, the file stays in the uploads folder and the upload succeeds.
- If the provider refuses the file, the upload fails and the member sees the error.

Files uploaded before you set up cloud storage stay where they are. FluentCommunity does not move them.

### Requiring Cloud Storage

On servers without a shared or persistent disk, a file kept "on the server" is lost at the next restart. Strict mode prevents that. Turn it on in `wp-config.php`:

```php
define('FLUENT_COMMUNITY_CLOUD_STORAGE_STRICT', true);
```

In strict mode, an upload that cannot reach cloud storage fails, and FluentCommunity deletes the local copy. This includes incomplete settings and a `cloud_storage` feature that is off: then every upload fails. The [`fluent_community/cloud_storage_strict`](/hooks/filters/miscellaneous#fluent-community-cloud-storage-strict) filter can turn strict mode on or off from code.

Each failed upload in strict mode fires [`fluent_community/cloud_storage_upload_failed`](/hooks/actions/media#fluent-community-cloud-storage-upload-failed) with the local path and a `WP_Error`. For example, to write each failure to the PHP error log:

```php
add_action('fluent_community/cloud_storage_upload_failed', function ($mediaPath, $error) {
    error_log(sprintf(
        '[my_addon] Cloud upload failed for %s: %s',
        basename($mediaPath),
        $error->get_error_message()
    ));
}, 10, 2);
```

Put this in a small plugin or a must-use plugin.

## Changing Providers

Changing the provider or bucket affects only new uploads. Older files keep their old URLs and stay at the old provider, so do not delete the old bucket while posts still use its files.

When a member deletes an older file, FluentCommunity cannot remove it from the old provider. It fires [`fluent_community/remote_media_delete_failed`](/hooks/actions/media#fluent-community-remote-media-delete-failed) with the media record and a `WP_Error`, and the file stays in the old bucket.

## Debugging

To check the setup:

1. Upload an image to a post in the portal.
2. Open the image in a new tab. Its URL should start with your public URL (R2, Bunny) or `https://community-media.s3-...` (S3), not with `/wp-content/uploads/`.
3. If the URL still points to `/wp-content/uploads/`, the settings are incomplete for that driver. Compare them with [Required Settings](#required-settings).

To see which driver is active without printing the keys, run this WP-CLI command on the server:

```bash
wp eval 'echo FluentCommunityPro\App\Modules\CloudStorage\StorageHelper::getConfig("view")["driver"], PHP_EOL;'
```

The `"view"` argument masks the keys. Without it, `getConfig()` returns them decrypted.

If the admin form shows "Could not connect to the remote storage service", the text after "Error:" comes from the provider. It usually means a wrong key, a wrong bucket name or a key without access to that bucket.
