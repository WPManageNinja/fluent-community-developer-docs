---
title: "Media Filters"
description: "Media filter hooks for FluentCommunity."
---

# Media Filters

26 unique filter hooks currently map to this category, across 40 call sites.

## Hook Inventory

| Hook | Edition | Call Sites | First Source |
| --- | --- | --- | --- |
| [`fluent_community/convert_image_to_webp`](#fluent-community-convert-image-to-webp) | Core | 2 | `fluent-community/app/Http/Controllers/FeedsController.php:1003` |
| [`fluent_community/generated_upload_file_name`](#fluent-community-generated-upload-file-name) | Core | 1 | `fluent-community/app/Services/Libs/FileSystem.php:240` |
| [`fluent_community/handle_remove_bulk_media`](#fluent-community-handle-remove-bulk-media) | Core | 2 | `fluent-community/app/Hooks/Handlers/CleanupHandler.php:152` |
| [`fluent_community/has_inline_image_upload`](#fluent-community-has-inline-image-upload) | Core | 1 | `fluent-community/app/Hooks/Handlers/PortalHandler.php:554` |
| [`fluent_community/has_video_embeder`](#fluent-community-has-video-embeder) | Core | 1 | `fluent-community/app/Hooks/Handlers/PortalHandler.php:553` |
| [`fluent_community/media_limit_exempt`](#fluent-community-media-limit-exempt) | Core | 1 | `fluent-community/app/Services/FeedsHelper.php:206` |
| [`fluent_community/media_public_url_{this}`](#fluent-community-media-public-url-this) | Core | 1 | `fluent-community/app/Models/Media.php:139` |
| [`fluent_community/media_signed_public_url_{this}`](#fluent-community-media-signed-public-url-this) | Core | 1 | `fluent-community/app/Models/Media.php:144` |
| [`fluent_community/media_upload_data`](#fluent-community-media-upload-data) | Core <span class="edition-note">(also fired by Pro)</span> | 4 | `fluent-community-pro/app/Modules/DocumentLibrary/Http/DocumentController.php:263` |
| [`fluent_community/media_upload_max_file_size`](#fluent-community-media-upload-max-file-size) | Core | 3 | `fluent-community/app/Http/Controllers/FeedsController.php:1151` |
| [`fluent_community/media_upload_max_file_unit`](#fluent-community-media-upload-max-file-unit) | Core | 3 | `fluent-community/app/Http/Controllers/FeedsController.php:1150` |
| [`fluent_community/media_upload_max_width_{context}`](#fluent-community-media-upload-max-width-context) | Core | 2 | `fluent-community/app/Http/Controllers/FeedsController.php:1011` |
| [`fluent_community/media_upload_resize`](#fluent-community-media-upload-resize) | Core | 2 | `fluent-community/app/Http/Controllers/FeedsController.php:1007` |
| [`fluent_community/oembed_cache_ttl`](#fluent-community-oembed-cache-ttl) | Core | 1 | `fluent-community/app/Services/RemoteUrlParser.php:44` |
| [`fluent_community/preview_metadata_pre_fetch`](#fluent-community-preview-metadata-pre-fetch) | Core | 1 | `fluent-community/app/Services/RemoteUrlParser.php:234` |
| [`fluent_community/rate_limit/giphy_per_minute`](#fluent-community-rate-limit-giphy-per-minute) | Core | 1 | `fluent-community/app/Hooks/Handlers/RateLimitHandler.php:92` |
| [`fluent_community/rate_limit/media_upload_per_minute`](#fluent-community-rate-limit-media-upload-per-minute) | Core | 1 | `fluent-community/app/Hooks/Handlers/RateLimitHandler.php:66` |
| [`fluent_community/rate_limit/oembed_per_minute`](#fluent-community-rate-limit-oembed-per-minute) | Core | 1 | `fluent-community/app/Hooks/Handlers/RateLimitHandler.php:79` |
| [`fluent_community/space_document_title_label`](#fluent-community-space-document-title-label) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Modules/DocumentLibrary/DocumentModule.php:60` |
| [`fluent_community/space_media_title_label`](#fluent-community-space-media-title-label) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Modules/MediaGallery/MediaGalleryModule.php:32` |
| [`fluent_community/space_media/api_response`](#fluent-community-space-media-api-response) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Modules/MediaGallery/Http/MediaGalleryController.php:53` |
| [`fluent_community/space_media/query`](#fluent-community-space-media-query) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Modules/MediaGallery/Services/MediaGalleryService.php:148` |
| [`fluent_community/space_media/transform_item`](#fluent-community-space-media-transform-item) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Modules/MediaGallery/Services/MediaGalleryService.php:56` |
| [`fluent_community/strip_image_meta`](#fluent-community-strip-image-meta) | Core | 1 | `fluent-community/app/Services/UploadHelper.php:379` |
| [`fluent_community/support_attachment_types`](#fluent-community-support-attachment-types) | Core | 3 | `fluent-community/app/Http/Controllers/FeedsController.php:1122` |
| [`fluent_community/upload_folder_name`](#fluent-community-upload-folder-name) | Core | 2 | `fluent-community/app/Services/Libs/FileSystem.php:40` |

<a id="fluent-community-convert-image-to-webp"></a>

## `fluent_community/convert_image_to_webp`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 2
- **When it fires:** Sets whether an uploaded image is converted to WebP.

The default is true unless the request sent `disable_convert=yes`. Conversion can happen in two places. During a resize, the resized image is saved as WebP. Without a resize, core converts the file afterwards, unless the request sent `skip_convert`. So returning `true` converts a small image too, when its extension can be converted. Two call sites carry this filter: the media upload endpoint and `UploadHelper::finishImageUpload()`, which the MCP image upload uses.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$willWebPConvert` | `bool` | Whether conversion is allowed. True unless the request turned it off. |
| 2 | `$file` | `array` | The uploaded file data: `file`, `url`, `type`. |

**Return:** `bool`. `false` keeps the original format.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/FeedsController.php:1003` | `$willWebPConvert` (mixed)<br>`$file` (mixed) |
| Core | `fluent-community/app/Services/UploadHelper.php:106` | `$willWebPConvert` (mixed)<br>`$file` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/convert_image_to_webp', function ($willWebPConvert, $file) {
    // Change $willWebPConvert here, using the other arguments if needed...
    return $willWebPConvert;
}, 10, 2);
```

**Related:** [`fluent_community/media_upload_resize`](#fluent-community-media-upload-resize) · [`fluent_community/media_upload_max_width_{context}`](#fluent-community-media-upload-max-width-context)

<a id="fluent-community-generated-upload-file-name"></a>

## `fluent_community/generated_upload_file_name`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Sets the random file name that an upload gets before it is written to disk.

The default is the original name with a prefix: `fluentcom-`, 32 random characters and `-fluentcom-`. The second argument gives you the name without the prefix. The filter runs for every upload that goes through FluentCommunity's `FileSystem` class, both normal uploads and sideloads.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$name` | `string` | The prefixed file name. |
| 2 | `$originalName` | `string` | The file name as the client sent it. |
| 3 | `$file` | `array` | The full file data being uploaded. |

**Return:** `string`. The file name to write. WordPress still passes it through `wp_unique_filename()`, which sanitises it and makes it unique in the folder.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/Libs/FileSystem.php:240` | `$file['name']` (array)<br>`$originalName` (mixed)<br>`$file` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/generated_upload_file_name', function ($name, $originalName, $file) {
    // Change $name here, using the other arguments if needed...
    return $name;
}, 10, 3);
```

<a id="fluent-community-handle-remove-bulk-media"></a>

## `fluent_community/handle_remove_bulk_media`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 2
- **When it fires:** Lets a storage driver take over the deletion of a whole collection of media rows.

The cleanup handler applies it at two points. The queue path deletes local rows (which removes their files) and only deactivates remote ones. The hard-delete path deletes every row. Returning `true` skips both. Your callback then must delete the rows and the files itself, because nothing else runs afterwards. The filter runs only for collections. It never runs for a single media model or for an empty collection.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$handled` | `bool` | Whether you took over the deletion. `false` by default. |
| 2 | `$media` | `\FluentCommunity\Framework\Database\Orm\Collection` | The media rows to remove. |

**Return:** `bool`. `true` skips the built-in deletion entirely.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/CleanupHandler.php:152` | `false` (bool)<br>`$media` (mixed) |
| Core | `fluent-community/app/Hooks/Handlers/CleanupHandler.php:183` | `false` (bool)<br>`$media` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/handle_remove_bulk_media', function ($handled, $media) {
    // Change $handled here, using the other arguments if needed...
    return $handled;
}, 10, 2);
```

**Related:** [`fluent_community/delete_remote_media_{this}`](/hooks/actions/media#fluent-community-delete-remote-media-this) · [`fluent_community/comment/media_deleted`](/hooks/actions/comments#fluent-community-comment-media-deleted)

<a id="fluent-community-has-inline-image-upload"></a>

## `fluent_community/has_inline_image_upload`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Sets whether members can upload images inline from the editor toolbar.

The flag is a string, not a boolean. It reaches the portal as `features.has_inline_image_upload`, and the Vue app compares it strictly with `'yes'`. Returning `true` therefore turns the feature off, just as `'no'` does. It controls the in-editor upload only. The separate attachment control, limited by `fluent_community/max_media_per_post`, does not change.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$hasInlineImageUpload` | `string` | `yes` to allow inline uploads, anything else to turn them off. `yes` by default. |

**Return:** `string`. Return the literal string `'yes'` to keep the feature on.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/PortalHandler.php:554` | `'yes'` (string) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/has_inline_image_upload', function ($hasInlineImageUpload) {
    // Change $hasInlineImageUpload here...
    return $hasInlineImageUpload;
}, 10, 1);
```

**Related:** [`fluent_community/max_media_per_post`](/hooks/filters/feeds#fluent-community-max-media-per-post)

<a id="fluent-community-has-video-embeder"></a>

## `fluent_community/has_video_embeder`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Sets whether the video embed control appears in the post composer.

It reaches the portal as `features.video_embeder` in `portal_vars` and is `true` by default. The Vue app only tests it for truthiness. Return the boolean `false` to hide the control. The string `'no'` is truthy, so it leaves the control visible. The control also needs the composer's own `videoApp` config, so it only appears in the create-post composer. Hiding it does not block video embeds sent through the API.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$hasVideoEmbeder` | `bool` | Whether the embed control is offered. `true` by default. |

**Return:** `bool`. Return a falsy value, preferably `false`, to hide the control.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/PortalHandler.php:553` | `true` (bool) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/has_video_embeder', function ($hasVideoEmbeder) {
    // Change $hasVideoEmbeder here...
    return $hasVideoEmbeder;
}, 10, 1);
```

**Related:** [`fluent_community/portal_vars`](/hooks/filters/rendering#fluent-community-portal-vars) · [`fluent_community/has_inline_image_upload`](#fluent-community-has-inline-image-upload)

<a id="fluent-community-media-limit-exempt"></a>

## `fluent_community/media_limit_exempt`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Exempts a member from the limit on how many images one post or comment may show.

By default site administrators and community moderators are exempt. A truthy return removes the limit for that member, and core then never reads `fluent_community/max_media_per_post`. The limit counts attached images and the images in the message text together. It is not a file size or storage limit.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$isExempt` | `bool` | Whether this member is exempt. True for admins and moderators. |
| 2 | `$user` | `\FluentCommunity\App\Models\User&#124;false` | The current member, or false when nobody is logged in. |

**Return:** `bool`. Core tests it for truthiness.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/FeedsHelper.php:206` | `$isExempt` (mixed)<br>`$user` (User) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/media_limit_exempt', function ($isExempt, $user) {
    // Change $isExempt here, using the other arguments if needed...
    return $isExempt;
}, 10, 2);
```

**Related:** [`fluent_community/max_media_per_post`](/hooks/filters/feeds#fluent-community-max-media-per-post)

<a id="fluent-community-media-public-url-this"></a>

## `fluent_community/media_public_url_{this}`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the public URL of a media item, named after its storage driver.

The suffix is `$media->driver`, which gives `fluent_community/media_public_url_local` and `fluent_community/media_public_url_s3`. It backs the `public_url` accessor, so it runs every time code reads a media URL. That can be several times per post in a feed list, so keep it free of network calls and queries. Nothing in either plugin hooks it by default. Pro cloud storage uses the signed variant instead.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$mediaUrl` | `string` | The stored URL. |
| 2 | `$media` | `\FluentCommunity\App\Models\Media` | The media row. |

**Return:** `string`. An absolute URL.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Models/Media.php:139` | `$this->media_url` (mixed)<br>`$this` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/media_public_url_{this}', function ($mediaUrl, $media) {
    // Change $mediaUrl here, using the other arguments if needed...
    return $mediaUrl;
}, 10, 2);
```

**Related:** [`fluent_community/media_signed_public_url_{this}`](#fluent-community-media-signed-public-url-this)

<a id="fluent-community-media-signed-public-url-this"></a>

## `fluent_community/media_signed_public_url_{this}`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the time-limited URL of a media item, named after its storage driver.

The suffix is `$media->driver`. Pro cloud storage hooks `fluent_community/media_signed_public_url_s3` to create a pre-signed S3 URL. Code asks for this URL only where it wants a temporary link. The only caller is the Pro document download, which asks for 900 seconds (15 minutes). It also passes a fourth `$args` array, which can set the download's content disposition. The method's default validity is 3600 seconds. With no handler, core returns the stored URL unchanged, and that URL never expires.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$mediaUrl` | `string` | The stored URL. |
| 2 | `$media` | `\FluentCommunity\App\Models\Media` | The media row. |
| 3 | `$time` | `int` | Requested validity in seconds. The method default is 3600; the document download passes 900. |

**Return:** `string`. An absolute URL.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Models/Media.php:144` | `$this->media_url` (mixed)<br>`$this` (mixed)<br>`$time` (mixed)<br>`$args` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/media_signed_public_url_{this}', function ($mediaUrl, $media, $time) {
    // Change $mediaUrl here, using the other arguments if needed...
    return $mediaUrl;
}, 10, 3);
```

**Related:** [`fluent_community/media_public_url_{this}`](#fluent-community-media-public-url-this)

<a id="fluent-community-media-upload-data"></a>

## `fluent_community/media_upload_data`

- **Type:** filter
- **Edition:** Core <span class="edition-note">(also fired by Pro)</span>
- **Call sites:** 4
- **When it fires:** Filters the attributes of a new media row just before core writes it.

It is the last point where you can redirect or reject an upload. The Pro cloud storage module rewrites `driver`, `media_path` and `media_url` here to move the file off the server. Return a `WP_Error` to show its message to the uploader. A falsy return also stops the upload, with a generic error. Four upload paths apply it: feed media, the MCP image upload (`UploadHelper::finishImageUpload()`), FluentPlayer and Pro documents. They share the core keys. Pro documents also pass `object_source` and `acl`.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$mediaData` | `array` | Attributes for the new media row: `media_type`, `driver`, `media_path`, `media_url`, `settings`. |
| 2 | `$file` | `array` | The processed upload, including `path`, `url`, `type` and a `meta` array with the image size. |

**Return:** `array`. The attributes to create the media row with. Return a `WP_Error` to reject the upload with a message, or a falsy value to reject it with a generic error.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/DocumentLibrary/Http/DocumentController.php:263` | `$mediaData` (mixed)<br>`$file` (mixed) |
| Core | `fluent-community/app/Http/Controllers/FeedsController.php:1220` | `$mediaData` (mixed)<br>`$file` (mixed) |
| Core | `fluent-community/app/Services/UploadHelper.php:223` | `$mediaData` (mixed)<br>`$file` (mixed) |
| Core | `fluent-community/Modules/Integrations/FluentPlayer/Http/Controllers/MediaController.php:104` | `$mediaData` (mixed)<br>`$file` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/media_upload_data', function ($mediaData, $file) {
    // Change $mediaData here, using the other arguments if needed...
    return $mediaData;
}, 10, 2);
```

**Related:** [`fluent_community/support_attachment_types`](#fluent-community-support-attachment-types) · [`fluent_community/upload_folder_name`](#fluent-community-upload-folder-name)

<a id="fluent-community-media-upload-max-file-size"></a>

## `fluent_community/media_upload_max_file_size`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 3
- **When it fires:** Sets the number part of the upload size limit.

It pairs with `fluent_community/media_upload_max_file_unit`, which supplies the unit. If you change one without the other, the limit changes scale. The media upload endpoint uses a default of 100 and multiplies the two into kilobytes for the validator. The MCP image upload also uses 100 and turns the pair into bytes. `UploadHelper::processUpload()` passes a default of 10, but nothing calls that method in either plugin. This is only FluentCommunity's own check. The PHP and server upload limits still apply first.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$maxFileSize` | `int` | The size number. 100 at the live call sites. |

**Return:** `int`. The size, read in the unit from `fluent_community/media_upload_max_file_unit`.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/FeedsController.php:1151` | `100` (int) |
| Core | `fluent-community/app/Services/UploadHelper.php:47` | `$options['max_size']` (array) |
| Core | `fluent-community/Modules/Mcp/Support/PostImages.php:343` | `100` (int) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/media_upload_max_file_size', function ($maxFileSize) {
    // Change $maxFileSize here...
    return $maxFileSize;
}, 10, 1);
```

**Related:** [`fluent_community/media_upload_max_file_unit`](#fluent-community-media-upload-max-file-unit)

<a id="fluent-community-media-upload-max-file-unit"></a>

## `fluent_community/media_upload_max_file_unit`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 3
- **When it fires:** Sets the unit of the upload size limit.

The default is `MB`. Core compares the value with `MB` and `GB` without regard to case. At the media upload endpoint, any other value means kilobytes, because the size goes to the validator without multiplying. The MCP image upload reads `GB` and `KB`, and treats any other value as `MB`. The endpoint also puts the string in the error message that the member sees, so keep it short.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$maxFileUnit` | `string` | `MB` by default. |

**Return:** `string`. `MB`, `GB`, or another value. The upload endpoint reads another value as kilobytes; the MCP image upload reads it as megabytes.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/FeedsController.php:1150` | `'MB'` (string) |
| Core | `fluent-community/app/Services/UploadHelper.php:46` | `$options['size_unit']` (array) |
| Core | `fluent-community/Modules/Mcp/Support/PostImages.php:342` | `'MB'` (string) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/media_upload_max_file_unit', function ($maxFileUnit) {
    // Change $maxFileUnit here...
    return $maxFileUnit;
}, 10, 1);
```

**Related:** [`fluent_community/media_upload_max_file_size`](#fluent-community-media-upload-max-file-size)

<a id="fluent-community-media-upload-max-width-context"></a>

## `fluent_community/media_upload_max_width_{context}`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 2
- **When it fires:** Sets the maximum width that an uploaded image is resized to, for one upload context.

The suffix is the `context` sent with the upload request. The portal uses values such as `avatar`, `cover_photo` and `feed`. Core skips the filter when the request has no context. The width takes effect only when resizing is on and the image is wider than the value. A width of 0 turns resizing off for that context. Core saves resized images at quality 90.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$maxWidth` | `int` | The width from the request, often empty. |
| 2 | `$file` | `array` | The uploaded file data. |

**Return:** `int`. The maximum width in pixels. 0 or a falsy value skips resizing.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/FeedsController.php:1011` | `$maxWidth` (mixed)<br>`$file` (mixed) |
| Core | `fluent-community/app/Services/UploadHelper.php:114` | `$maxWidth` (mixed)<br>`$file` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/media_upload_max_width_{context}', function ($maxWidth, $file) {
    // Change $maxWidth here, using the other arguments if needed...
    return $maxWidth;
}, 10, 2);
```

**Related:** [`fluent_community/media_upload_resize`](#fluent-community-media-upload-resize) · [`fluent_community/convert_image_to_webp`](#fluent-community-convert-image-to-webp)

<a id="fluent-community-media-upload-resize"></a>

## `fluent_community/media_upload_resize`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 2
- **When it fires:** Sets whether an uploaded image is resized at all.

The two call sites start from different defaults. At the media upload endpoint, the value is the request's raw `resize` parameter, so it is falsy unless the client asked for a resize. In `UploadHelper::finishImageUpload()` it is true unless the `resize` option is the string `yes`. The MCP image upload uses that method, so it resizes by default. A resize also needs a width that is not zero. WebP conversion can happen without a resize.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$willResize` | `mixed` | The request's `resize` value at the upload endpoint, not cast to bool. |
| 2 | `$file` | `array` | The uploaded file data. |

**Return:** A truthy value to allow resizing. Core only tests it for truthiness, so a non-empty string works.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/FeedsController.php:1007` | `$willResize` (mixed)<br>`$file` (mixed) |
| Core | `fluent-community/app/Services/UploadHelper.php:110` | `$willResize` (mixed)<br>`$file` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/media_upload_resize', function ($willResize, $file) {
    // Change $willResize here, using the other arguments if needed...
    return $willResize;
}, 10, 2);
```

**Related:** [`fluent_community/media_upload_max_width_{context}`](#fluent-community-media-upload-max-width-context) · [`fluent_community/convert_image_to_webp`](#fluent-community-convert-image-to-webp)

<a id="fluent-community-oembed-cache-ttl"></a>

## `fluent_community/oembed_cache_ttl`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Sets how long a successful link preview stays cached, in seconds.

The default is one day. Core casts the value to int, so a value of zero or less turns caching off. The filter runs before the cache is read, so it fires on a hit as well as a miss. It does not run when `fluent_community/remote_preview_pre_parse` has already returned a preview. It covers the oEmbed answer only. The fallback that reads page metadata caches separately, under a WordPress core filter. Core never caches a failed lookup.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$ttl` | `int` | Seconds to cache. One day by default. |
| 2 | `$url` | `string` | The URL being previewed. |

**Return:** `int`. Cast to int; zero or less turns the cache off.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/RemoteUrlParser.php:44` | `DAY_IN_SECONDS` (mixed)<br>`$url` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/oembed_cache_ttl', function ($ttl, $url) {
    // Change $ttl here, using the other arguments if needed...
    return $ttl;
}, 10, 2);
```

**Related:** [`fluent_community/remote_preview_pre_parse`](/hooks/filters/miscellaneous#fluent-community-remote-preview-pre-parse)

<a id="fluent-community-preview-metadata-pre-fetch"></a>

## `fluent_community/preview_metadata_pre_fetch`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Lets a callback supply link preview data instead of fetching the remote page.

Return an array to skip the HTTP request. Core writes your array into the same object cache entry that a real fetch fills, for an hour by default. Core uses only arrays. Anything else, a `WP_Error` included, is ignored, and the fetch goes ahead. Use the same shape the parser makes: `title`, `image`, `description`, `icon`, `type` and `url`. The post stores it as it is in `meta.media_preview`. Core checks the cache before this filter, so the filter does not run for a URL that is already cached.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$preempted` | `mixed` | `null` by default. |
| 2 | `$url` | `string` | The URL being previewed, with any trailing slash removed. |

**Return:** An `array` of preview data to skip the remote fetch, or `null` to let it run. Core ignores values that are not arrays.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/RemoteUrlParser.php:234` | `null` (mixed)<br>`$url` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/preview_metadata_pre_fetch', function ($preempted, $url) {
    // Change $preempted here, using the other arguments if needed...
    return $preempted;
}, 10, 2);
```

**Related:** [`fluent_community/feed_oembed_api_response`](/hooks/filters/feeds#fluent-community-feed-oembed-api-response)

<a id="fluent-community-rate-limit-giphy-per-minute"></a>

## `fluent_community/rate_limit/giphy_per_minute`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Sets how many Giphy searches one member may make per minute.

The default is 30, and core uses the value as given. Return a positive integer: zero, a negative number or null blocks every request for that member. The window is a fixed minute per member that starts at the member's first search. A new value applies to a window that is already running. A refused search is not counted. If the counter lock times out, the request is refused.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$limit` | `int` | Searches allowed per minute. 30 by default. |

**Return:** `int`. Used without casting.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/RateLimitHandler.php:92` | `30` (int) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/rate_limit/giphy_per_minute', function ($limit) {
    // Change $limit here...
    return $limit;
}, 10, 1);
```

**Related:** [`fluent_community/check_rate_limit/giphy`](/hooks/actions/media#fluent-community-check-rate-limit-giphy)

<a id="fluent-community-rate-limit-media-upload-per-minute"></a>

## `fluent_community/rate_limit/media_upload_per_minute`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Sets how many uploads one member may make per minute.

The default is 10. Core counts upload requests in a locked counter per member, not media rows. The window is a fixed minute that starts at the member's first upload. A request that is refused is not counted. If the lock times out, the upload is refused. Site administrators are exempt before the filter runs. Over the limit, the core listener throws an exception. The upload endpoint turns it into a 429 error, and the MCP upload into a `WP_Error`.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$limitPerMinute` | `int` | Uploads allowed per minute. 10 by default. |

**Return:** `int`. The limit.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/RateLimitHandler.php:66` | `10` (int) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/rate_limit/media_upload_per_minute', function ($limitPerMinute) {
    // Change $limitPerMinute here...
    return $limitPerMinute;
}, 10, 1);
```

**Related:** [`fluent_community/check_rate_limit/media_upload`](/hooks/actions/media#fluent-community-check-rate-limit-media-upload) · [`fluent_community/rate_limit/posts_per_5_minutes`](/hooks/filters/feeds#fluent-community-rate-limit-posts-per-5-minutes)

<a id="fluent-community-rate-limit-oembed-per-minute"></a>

## `fluent_community/rate_limit/oembed_per_minute`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/RateLimitHandler.php:79` | `20` (int) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/rate_limit/oembed_per_minute', function ($param1) {
    // Change $param1 here...
    return $param1;
}, 10, 1);
```

<a id="fluent-community-space-document-title-label"></a>

## `fluent_community/space_document_title_label`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Sets the "Documents" label in a space's header menu.

Core reaches it only for spaces where the viewer's permissions include `can_view_documents`. That needs Pro, the document library turned on for the space, and an access setting that lets the viewer in. It renames the menu entry only. The route name and the API paths do not change.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$label` | `string` | Menu label. "Documents" by default. |
| 2 | `$space` | `\FluentCommunity\App\Models\BaseSpace` | The space that the header is built for. |

**Return:** The menu label string.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/DocumentLibrary/DocumentModule.php:60` | `__('Documents', 'fluent-community-pro')` (mixed)<br>`$space` (Space) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/space_document_title_label', function ($label, $space) {
    // Change $label here, using the other arguments if needed...
    return $label;
}, 10, 2);
```

**Related:** [`fluent_community/space_media_title_label`](#fluent-community-space-media-title-label)

<a id="fluent-community-space-media-title-label"></a>

## `fluent_community/space_media_title_label`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Sets the "Media" label in a space's header menu.

Core reaches it only for spaces where the viewer's permissions include `can_view_media`. That needs Pro, the media gallery turned on for the space, and an access setting that lets the viewer in. It renames the menu entry only. The route name and the API path do not change. The media entry is added at priority 0, before the documents entry at priority 1.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$label` | `string` | Menu label. "Media" by default. |
| 2 | `$space` | `\FluentCommunity\App\Models\BaseSpace` | The space that the header is built for. |

**Return:** The menu label string.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/MediaGallery/MediaGalleryModule.php:32` | `__('Media', 'fluent-community-pro')` (mixed)<br>`$space` (Space) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/space_media_title_label', function ($label, $space) {
    // Change $label here, using the other arguments if needed...
    return $label;
}, 10, 2);
```

**Related:** [`fluent_community/space_document_title_label`](#fluent-community-space-document-title-label)

<a id="fluent-community-space-media-api-response"></a>

## `fluent_community/space_media/api_response`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Filters the media gallery API response.

The payload always has `items`, `has_more` and `cursor`. `has_audio` is there only on the first page (no cursor), because the gallery decides once whether to show the audio tab. The filter runs after `fluent_community/space_media/viewed`.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$response` | `array` | Response payload: `items`, `has_more`, `cursor`, and `has_audio` on the first page. |
| 2 | `$space` | `\FluentCommunity\App\Models\Space` | The space whose gallery was listed. |
| 3 | `$type` | `string` | One of `photos`, `videos`, `audios`. |

**Return:** The response payload array.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/MediaGallery/Http/MediaGalleryController.php:53` | `$response` (mixed)<br>`$space` (Space)<br>`$type` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/space_media/api_response', function ($response, $space, $type) {
    // Change $response here, using the other arguments if needed...
    return $response;
}, 10, 3);
```

**Related:** [`fluent_community/space_media/query`](#fluent-community-space-media-query) · [`fluent_community/space_media/viewed`](/hooks/actions/media#fluent-community-space-media-viewed)

<a id="fluent-community-space-media-query"></a>

## `fluent_community/space_media/query`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Filters the media gallery query before it is paged.

The query covers active media on published posts in the space. The type filter is already applied: `photos` means image types. `videos` and `audios` both mean `fluent_player` media, split by an audio marker in the settings. The cursor and the page size are applied after this filter. Use this hook to add conditions or eager loads. Return a query builder, or the endpoint fails.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$query` | `\FluentCommunity\Framework\Database\Orm\Builder` | The `Media` query for this space and tab. |
| 2 | `$space` | `\FluentCommunity\App\Models\Space` | The space whose gallery is listed. |
| 3 | `$type` | `string` | One of `photos`, `videos`, `audios`. |

**Return:** The query builder.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/MediaGallery/Services/MediaGalleryService.php:148` | `$query` (mixed)<br>`$space` (Space)<br>`$type` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/space_media/query', function ($query, $space, $type) {
    // Change $query here, using the other arguments if needed...
    return $query;
}, 10, 3);
```

**Related:** [`fluent_community/space_media/api_response`](#fluent-community-space-media-api-response)

<a id="fluent-community-space-media-transform-item"></a>

## `fluent_community/space_media/transform_item`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Filters one media item as the gallery shapes it for the API.

It runs once per row on every page of the gallery. Keep callbacks cheap and avoid queries per item. The post and its author's profile are already eager-loaded on the model. The `kind` key is the gallery's own type (`image`, `video` or `audio`), not the raw MIME type. The raw type is in `media_type`. The gallery lists only media from published posts in the space, so `feed` is set in practice. The code still allows `null` there.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$item` | `array` | The item payload: `id`, `url`, `media_type`, `kind`, `settings`, `created_at`, `feed`. |
| 2 | `$media` | `\FluentCommunity\App\Models\Media` | The media row behind it. |
| 3 | `$space` | `\FluentCommunity\App\Models\Space` | The space whose gallery is listed. |

**Return:** The item payload array.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/MediaGallery/Services/MediaGalleryService.php:56` | `array (7 keys: id, url, media_type, …)` (array)<br>`$m` (mixed)<br>`$space` (Space) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/space_media/transform_item', function ($item, $media, $space) {
    // Change $item here, using the other arguments if needed...
    return $item;
}, 10, 3);
```

**Related:** [`fluent_community/space_media/query`](#fluent-community-space-media-query) · [`fluent_community/space_media/api_response`](#fluent-community-space-media-api-response)

<a id="fluent-community-strip-image-meta"></a>

## `fluent_community/strip_image_meta`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/UploadHelper.php:379` | `$isEnabled` (mixed)<br>`$file` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/strip_image_meta', function ($isEnabled, $file) {
    // Change $isEnabled here, using the other arguments if needed...
    return $isEnabled;
}, 10, 2);
```

<a id="fluent-community-support-attachment-types"></a>

## `fluent_community/support_attachment_types`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 3
- **When it fires:** Sets the MIME types that FluentCommunity's image uploads accept.

Three call sites apply it, and their defaults differ. `FeedsController::handleMediaUpload()` includes `image/heic`. `UploadHelper::processUpload()` does not, but nothing calls that method in either plugin. The MCP image upload keeps only the types that are also in its own list: JPEG, PNG, GIF and WebP. So you can narrow MCP uploads here but not widen them. A callback that rebuilds the array, instead of adding to it, changes behaviour on one path without warning. The upload endpoint also takes the WebP-convertible extensions from this list. Adding a non-image type therefore does more than change validation.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$mimeTypes` | `array` | Accepted MIME type strings. Image types only by default. |

**Return:** `array`. MIME type strings. Core joins them into the validator's `mimetypes` rule, so return a flat list.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/FeedsController.php:1122` | `array (6 items)` (array) |
| Core | `fluent-community/app/Services/UploadHelper.php:35` | `array (7 items)` (array) |
| Core | `fluent-community/Modules/Mcp/Support/PostImages.php:215` | `self::IMAGE_TYPES` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/support_attachment_types', function ($mimeTypes) {
    // Change $mimeTypes here...
    return $mimeTypes;
}, 10, 1);
```

**Related:** [`fluent_community/media_upload_data`](#fluent-community-media-upload-data)

<a id="fluent-community-upload-folder-name"></a>

## `fluent_community/upload_folder_name`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 2
- **When it fires:** Sets the folder, under the WordPress uploads base directory, that FluentCommunity writes media into.

The default is the `FLUENT_COMMUNITY_UPLOAD_DIR` constant, `fluent-community` unless a site defines it. Core applies the filter in two places that must agree: the folder lookup and the upload folder override. So filter it every time, not for one code path. When core creates the folder, it writes a hardening `.htaccess` and an `index.php` into it. A folder that already exists gets the `index.php`, but not the `.htaccess`. Pro's document library adds `/space_documents` to the name for document uploads. It does not remove its filter, so the change lasts for the rest of that request.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$folderName` | `string` | The folder name under the uploads base directory, without a leading slash. |

**Return:** `string`. The folder name. Core does not move existing media, so a change leaves earlier uploads at the old path.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/Libs/FileSystem.php:40` | `FLUENT_COMMUNITY_UPLOAD_DIR` (mixed) |
| Core | `fluent-community/app/Services/Libs/FileSystem.php:196` | `FLUENT_COMMUNITY_UPLOAD_DIR` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/upload_folder_name', function ($folderName) {
    // Change $folderName here...
    return $folderName;
}, 10, 1);
```

