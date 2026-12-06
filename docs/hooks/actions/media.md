---
title: "Media Actions"
description: "Media action hooks for FluentCommunity."
---

# Media Actions

11 unique action hooks currently map to this category, across 24 call sites.

## Hook Inventory

| Hook | Edition | Call Sites | First Source |
| --- | --- | --- | --- |
| [`fluent_community/check_rate_limit/giphy`](#fluent-community-check-rate-limit-giphy) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Modules/Giphy/Http/Controllers/GiphyController.php:48` |
| [`fluent_community/check_rate_limit/media_upload`](#fluent-community-check-rate-limit-media-upload) | Core | 2 | `fluent-community/app/Http/Controllers/FeedsController.php:1108` |
| [`fluent_community/check_rate_limit/oembed`](#fluent-community-check-rate-limit-oembed) | Core | 3 | `fluent-community/app/Http/Controllers/FeedsController.php:1613` |
| [`fluent_community/cloud_storage_upload_failed`](#fluent-community-cloud-storage-upload-failed) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Modules/CloudStorage/CloudStorageModule.php:100` |
| [`fluent_community/delete_remote_media_{this}`](#fluent-community-delete-remote-media-this) | Core | 1 | `fluent-community/app/Models/Media.php:154` |
| [`fluent_community/document/local_file_access`](#fluent-community-document-local-file-access) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Modules/DocumentLibrary/DocumentModule.php:331` |
| [`fluent_community/feed/media_deleted`](#fluent-community-feed-media-deleted) | <span class="pro-badge">PRO</span> | 4 | `fluent-community-pro/app/Modules/DocumentLibrary/DocumentModule.php:34` |
| [`fluent_community/maybe_delete_draft_medias`](#fluent-community-maybe-delete-draft-medias) | Core | 1 | `fluent-community/app/Hooks/Handlers/Scheduler.php:18` |
| [`fluent_community/remote_media_delete_failed`](#fluent-community-remote-media-delete-failed) | <span class="pro-badge">PRO</span> | 2 | `fluent-community-pro/app/Modules/CloudStorage/CloudStorageModule.php:113` |
| [`fluent_community/remove_medias_by_url`](#fluent-community-remove-medias-by-url) | Core <span class="edition-note">(also fired by Pro)</span> | 7 | `fluent-community-pro/app/Modules/Quiz/QuizHelper.php:187` |
| [`fluent_community/space_media/viewed`](#fluent-community-space-media-viewed) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Modules/MediaGallery/Http/MediaGalleryController.php:51` |

<a id="fluent-community-check-rate-limit-giphy"></a>

## `fluent_community/check_rate_limit/giphy`

- **Type:** action
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Runs before a Giphy search is sent, so a listener can refuse it.

To refuse, throw an exception. The endpoint then answers 429 with the exception's message. Returning a value does nothing. The client sees the message as written, so keep internal detail out of it. The endpoint catches only exceptions, so a PHP `Error` escapes as a 500. Core's own rate limiter listens here and exempts site admins before it counts. The hook fires only for a logged-in member. The cached first page of trending GIFs is served before this point, so the hook does not fire for every Giphy request.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$user` | `\FluentCommunity\App\Models\User` | The member making the search. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/Giphy/Http/Controllers/GiphyController.php:48` | `$user` (User) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/check_rate_limit/giphy', function ($user) {
    // Your code here, with $user...
}, 10, 1);
```

**Related:** [`fluent_community/rate_limit/giphy_per_minute`](/hooks/filters/media#fluent-community-rate-limit-giphy-per-minute)

<a id="fluent-community-check-rate-limit-media-upload"></a>

## `fluent_community/check_rate_limit/media_upload`

- **Type:** action
- **Edition:** Core
- **Call sites:** 2
- **When it fires:** Runs before an upload is processed, so a rate limiter can stop it.

Core attaches `RateLimitHandler::maybeLimitMediaUpload()`. It counts the member's uploads in a locked per-minute counter and throws an exception once the member passes `fluent_community/rate_limit/media_upload_per_minute`. Site administrators are exempt inside that callback. At the upload endpoint it runs after the PHP upload size check and before MIME validation, so no file data is available yet. The endpoint answers 429 with the exception message. The MCP image upload fires it too, before it fetches the image, and returns the message as a `WP_Error`.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$user` | `\FluentCommunity\App\Models\User` | The uploading member. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/FeedsController.php:1108` | `$user` (User) |
| Core | `fluent-community/Modules/Mcp/Support/PostImages.php:188` | `Helper::getCurrentUser()` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/check_rate_limit/media_upload', function ($user) {
    // Your code here, with $user...
}, 10, 1);
```

**Related:** [`fluent_community/rate_limit/media_upload_per_minute`](/hooks/filters/media#fluent-community-rate-limit-media-upload-per-minute)

<a id="fluent-community-check-rate-limit-oembed"></a>

## `fluent_community/check_rate_limit/oembed`

- **Type:** action
- **Edition:** Core
- **Call sites:** 3

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/FeedsController.php:1613` | `$currentUser` (User) |
| Core | `fluent-community/app/Services/FeedsHelper.php:1158` | `$user` (User) |
| Core | `fluent-community/Modules/FeaturesHandler.php:104` | `$user` (User) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/check_rate_limit/oembed', function ($currentUser) {
    // Your code here, with $currentUser...
}, 10, 1);
```

<a id="fluent-community-cloud-storage-upload-failed"></a>

## `fluent_community/cloud_storage_upload_failed`

- **Type:** action
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Fires when Pro cloud storage refuses an upload.

Core has already deleted the local file when this runs, and no media row was written. The path is useful for logging only. It fires once per failed file, so one request with several files can fire it several times. It fires only in strict mode, including strict mode with cloud storage turned off. Without strict mode it never fires. A push that fails with an exception or an empty answer then keeps the file on the server. A push that returns a `WP_Error` refuses the upload but keeps the local file.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$mediaPath` | `string` | The local path the file had before it was deleted. |
| 2 | `$error` | `\WP_Error` | Why the push failed. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/CloudStorage/CloudStorageModule.php:100` | `$mediaPath` (mixed)<br>`$error` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/cloud_storage_upload_failed', function ($mediaPath, $error) {
    // Your code here, with $mediaPath and $error...
}, 10, 2);
```

**Related:** [`fluent_community/cloud_storage_strict`](/hooks/filters/miscellaneous#fluent-community-cloud-storage-strict)

<a id="fluent-community-delete-remote-media-this"></a>

## `fluent_community/delete_remote_media_{this}`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Asks a storage driver to delete a media file that it holds, named after the driver.

The suffix is `$media->driver`, so Pro cloud storage listens on `fluent_community/delete_remote_media_s3`. It is the else branch of `Media::deleteFile()`, which runs when a media row is deleted. Core deletes local files directly, and they never reach a hook. Nothing checks that a handler exists. A media row on a driver without a handler loses its database row, and the remote file stays.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$media` | `\FluentCommunity\App\Models\Media` | The media row whose remote file should be removed. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Models/Media.php:154` | `$this` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/delete_remote_media_{this}', function ($media) {
    // Your code here, with $media...
}, 10, 1);
```

**Related:** [`fluent_community/media_public_url_{this}`](/hooks/filters/media#fluent-community-media-public-url-this) · [`fluent_community/handle_remove_bulk_media`](/hooks/filters/media#fluent-community-handle-remove-bulk-media)

<a id="fluent-community-document-local-file-access"></a>

## `fluent_community/document/local_file_access`

- **Type:** action
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Fires just before a locally stored document is streamed to the browser.

It runs after the permission check has passed, on the local driver path only. Documents on a cloud storage driver redirect to a signed URL and never reach this action. It fires for inline views as well as downloads. Headers are not sent yet, so a callback can still stop the request. It covers document downloads only, not media gallery items.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$document` | `\FluentCommunity\App\Models\Media` | The media row being served (`object_source` is `space_document` or `lesson_document`). |
| 2 | `$forceDownload` | `string` | The raw `force_download` request value. Empty means PDFs and raster images open inline. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/DocumentLibrary/DocumentModule.php:331` | `$document` (mixed)<br>`$forceDownload` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/document/local_file_access', function ($document, $forceDownload) {
    // Your code here, with $document and $forceDownload...
}, 10, 2);
```

<a id="fluent-community-feed-media-deleted"></a>

## `fluent_community/feed/media_deleted`

- **Type:** action
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 4
- **When it fires:** Asks core to detach and clean up one or more media rows of a post.

Despite the name, it is a request to clean up. It does not report a delete that already happened. Core's `CleanupHandler::handleMediaDelete()` does the work and queues the files for removal. A single lesson document goes to the lesson-specific path instead. The only callers are in the Pro document library, which passes documents that are replaced or removed. Core itself never fires it. Removing a post's preview image does not fire it either.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$media` | `mixed` | Either a single `\FluentCommunity\App\Models\Media` model or a collection of them. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/DocumentLibrary/DocumentModule.php:34` | `$documents` (mixed) |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/DocumentLibrary/DocumentModule.php:180` | `$documents` (mixed) |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/DocumentLibrary/DocumentModule.php:207` | `$deletedDocuments` (mixed) |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/DocumentLibrary/Http/DocumentController.php:206` | `$media` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/feed/media_deleted', function ($media) {
    // Your code here, with $media...
}, 10, 1);
```

**Related:** [`fluent_community/remove_medias_by_url`](#fluent-community-remove-medias-by-url)

<a id="fluent-community-maybe-delete-draft-medias"></a>

## `fluent_community/maybe_delete_draft_medias`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires every hour to clean up media that was uploaded but never attached to anything.

The `fluent_community_scheduled_hour_jobs` handler fires it. The core callback deletes inactive media rows older than two hours, 30 at a time. It repeats until none are left or the request has used about 45 seconds. A very large backlog therefore drains over several runs. The two-hour grace period lets a member leave a composer open without losing an upload. It takes no arguments.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/Scheduler.php:18` | No parameters |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/maybe_delete_draft_medias', function () {
    // Your code here...
}, 10, 0);
```

**Related:** [`fluent_community_scheduled_hour_jobs`](/hooks/actions/settings#fluent-community-scheduled-hour-jobs) · [`fluent_community/handle_remove_bulk_media`](/hooks/filters/media#fluent-community-handle-remove-bulk-media)

<a id="fluent-community-remote-media-delete-failed"></a>

## `fluent_community/remote_media_delete_failed`

- **Type:** action
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 2

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/CloudStorage/CloudStorageModule.php:113` | `$media` (mixed)<br>`$result` (mixed) |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/CloudStorage/CloudStorageModule.php:124` | `$media` (mixed)<br>`$result` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/remote_media_delete_failed', function ($media, $result) {
    // Your code here, with $media and $result...
}, 10, 2);
```

<a id="fluent-community-remove-medias-by-url"></a>

## `fluent_community/remove_medias_by_url`

- **Type:** action
- **Edition:** Core <span class="edition-note">(also fired by Pro)</span>
- **Call sites:** 7
- **When it fires:** Asks core to delete the media records that match a set of public URLs.

It is an action, and core's `CleanupHandler` does the work: it finds the media rows for the URLs and queues their files for removal. Fire it yourself when you replace an image that FluentCommunity owns. Spaces, space groups, profiles, lock screens and Pro quizzes all do. The optional `$wheres` array accepts `sub_object_id`, `user_id` and `object_sources`. Each one narrows the lookup, so a shared URL does not delete media that belongs to another record or user. Without them, every matching row is removed.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$mediaUrls` | `array` | Public media URLs to remove. An empty array does nothing. |
| 2 | `$wheres` | `array` | Optional limits: `sub_object_id`, `user_id` and `object_sources` (a list). |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/Quiz/QuizHelper.php:187` | `$dropped` (mixed)<br>`[ 'sub_object_id' => $lessonId, ]` (array) |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/Quiz/QuizHelper.php:292` | `$deleteMediaUrls` (mixed)<br>`[ 'sub_object_id' => $lessonId, ]` (array) |
| Core | `fluent-community/app/Http/Controllers/ProfileController.php:250` | `$deletedMedias` (mixed)<br>`array (2 keys: user_id, object_sources)` (array) |
| Core | `fluent-community/app/Models/BaseSpace.php:395` | `$deletePhotos` (mixed)<br>`[ 'sub_object_id' => $this->id, ]` (array) |
| Core | `fluent-community/app/Models/SpaceGroup.php:131` | `$deletePhotos` (mixed)<br>`[ 'sub_object_id' => $this->id, ]` (array) |
| Core | `fluent-community/app/Services/Helper.php:918` | `[ $url ]` (array)<br>`[ 'sub_object_id' => $subObjectId, ]` (array) |
| Core | `fluent-community/app/Services/LockscreenService.php:210` | `$deleteMediaUrls` (mixed)<br>`[ 'sub_object_id' => $spaceId, ]` (array) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/remove_medias_by_url', function ($mediaUrls, $wheres) {
    // Your code here, with $mediaUrls and $wheres...
}, 10, 2);
```

**Related:** [`fluent_community/feed/media_deleted`](#fluent-community-feed-media-deleted)

<a id="fluent-community-space-media-viewed"></a>

## `fluent_community/space_media/viewed`

- **Type:** action
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Fires when a member loads a page of a space media gallery.

It fires once per request, including each paged scroll. Treat it as a page-view signal, not a first-visit signal. It runs only after the `can_view_media` permission check has passed.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$space` | `\FluentCommunity\App\Models\Space` | The space whose gallery was viewed. |
| 2 | `$user` | `\FluentCommunity\App\Models\User` | The viewer, or null for a guest on a public space. |
| 3 | `$type` | `string` | The tab viewed: `photos`, `videos` or `audios`. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/MediaGallery/Http/MediaGalleryController.php:51` | `$space` (Space)<br>`$user` (User)<br>`$type` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/space_media/viewed', function ($space, $user, $type) {
    // Your code here, with $space, $user and $type...
}, 10, 3);
```

**Related:** [`fluent_community/space_media/api_response`](/hooks/filters/media#fluent-community-space-media-api-response)

