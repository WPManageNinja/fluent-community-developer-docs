---
title: "Integrations Filters"
description: "Integrations filter hooks for FluentCommunity."
---

# Integrations Filters

10 unique filter hooks currently map to this category, across 10 call sites.

## Hook Inventory

| Hook | Edition | Call Sites | First Source |
| --- | --- | --- | --- |
| [`fluent_community/can_install_addons`](#fluent-community-can-install-addons) | Core | 1 | `fluent-community/app/Functions/Utility.php:488` |
| [`fluent_community/fluent_player/fallback_timings`](#fluent-community-fluent-player-fallback-timings) | Core | 1 | `fluent-community/Modules/Integrations/FluentPlayer/Bootstrap.php:250` |
| [`fluent_community/fluent_player/max_audios_per_post`](#fluent-community-fluent-player-max-audios-per-post) | Core | 1 | `fluent-community/Modules/Integrations/FluentPlayer/Bootstrap.php:325` |
| [`fluent_community/fluentform__defaults`](#fluent-community-fluentform--defaults) | Core | 1 | `fluent-community/Modules/Integrations/FluentForms/Bootstrap.php:58` |
| [`fluent_community/fluentplayer_defaults_settings`](#fluent-community-fluentplayer-defaults-settings) | Core | 1 | `fluent-community/Modules/Integrations/FluentPlayer/Http/Controllers/MediaController.php:749` |
| [`fluent_community/support_audio_types`](#fluent-community-support-audio-types) | Core | 1 | `fluent-community/Modules/Integrations/FluentPlayer/Bootstrap.php:202` |
| [`fluent_community/support_video_types`](#fluent-community-support-video-types) | Core | 1 | `fluent-community/Modules/Integrations/FluentPlayer/Bootstrap.php:192` |
| [`fluent_community/video_upload_max_file_size`](#fluent-community-video-upload-max-file-size) | Core | 1 | `fluent-community/Modules/Integrations/FluentPlayer/Http/Controllers/MediaController.php:61` |
| [`fluent_community/video_upload_max_file_unit`](#fluent-community-video-upload-max-file-unit) | Core | 1 | `fluent-community/Modules/Integrations/FluentPlayer/Http/Controllers/MediaController.php:60` |
| [`fluent_community/wppayform__defaults`](#fluent-community-wppayform--defaults) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Modules/Integrations/Paymattic/Bootstrap.php:65` |

<a id="fluent-community-can-install-addons"></a>

## `fluent_community/can_install_addons`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Turns off installing and activating add-ons from inside the community.

The default is true, and the result is cast to bool. The filter can only restrict. WordPress's own `install_plugins` and `activate_plugins` capabilities still apply, so returning true gives no one extra rights. It guards the install endpoint itself, not only the buttons. A host that wants to lock this down should use this filter instead of hiding the UI.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$canInstall` | `bool` | Whether add-ons may be installed. True by default. |

**Return:** `bool`: cast from the returned value.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Functions/Utility.php:488` | `true` (bool) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/can_install_addons', function ($canInstall) {
    // Change $canInstall here...
    return $canInstall;
}, 10, 1);
```

**Related:** [`fluent_community/install_fluent_event_plugin`](/hooks/actions/integrations#fluent-community-install-fluent-event-plugin)

<a id="fluent-community-fluent-player-fallback-timings"></a>

## `fluent_community/fluent_player/fallback_timings`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the timeouts that the portal uses to decide that a FluentPlayer embed has failed.

All five values are milliseconds, and they control the fallback path only. They set how long the portal waits for the player content, its script and its start-up. After that, it gives up and shows a plain link. The plugin adds them to the payload only when FluentPlayer is active. The portal reads them once at page load, so a change applies on the next render. Higher values hide real failures for longer. Lower values can report a false failure on a slow connection.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$timings` | `array` | `content_timeout_ms`, `script_timeout_ms`, `script_grace_ms`, `init_timeout_ms`, `stall_timeout_ms`. |

**Return:** `array`: the timing map. The portal reads each key by name.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Integrations/FluentPlayer/Bootstrap.php:250` | `array (5 keys: content_timeout_ms, script_timeout_ms, script_grace_ms, …)` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/fluent_player/fallback_timings', function ($timings) {
    // Change $timings here...
    return $timings;
}, 10, 1);
```

**Related:** [`fluent_community/fluentplayer_defaults_settings`](#fluent-community-fluentplayer-defaults-settings)

<a id="fluent-community-fluent-player-max-audios-per-post"></a>

## `fluent_community/fluent_player/max_audios_per_post`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters how many audio items one post may have.

The default is 10. After the filter, the plugin clamps the value to between 1 and 50. So a callback cannot raise the ceiling above 50, or turn audio off by returning 0. The clamp bounds the sanitisation and database work, as the comment at the call site explains. The final number trims the submitted list on the server. It also reaches the composer as `features.fluent_player.max_audios_per_post`.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$maxAudios` | `int` | Audio items allowed per post. 10 by default. |

**Return:** `int`: cast to an integer and clamped to between 1 and 50.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Integrations/FluentPlayer/Bootstrap.php:325` | `10` (int) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/fluent_player/max_audios_per_post', function ($maxAudios) {
    // Change $maxAudios here...
    return $maxAudios;
}, 10, 1);
```

**Related:** [`fluent_community/support_audio_types`](#fluent-community-support-audio-types)

<a id="fluent-community-fluentform--defaults"></a>

## `fluent_community/fluentform__defaults`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the default settings of a Fluent Forms integration feed for FluentCommunity.

These are the starting values of the feed form that an admin sees when connecting a Fluent Forms form to the community. They describe a new, unsaved feed, not the settings of a saved one. Once configured, mapping keys such as `Email` and `username` hold Fluent Forms shortcodes. The double `_` in the hook name is not a typo.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$fields` | `array` | Feed defaults: `name`, `space_ids`, `Email`, `username`, `enableAutoLogin`, `sendEmailToNewUser`, `conditionals`, `enabled`. |
| 2 | `$formId` | `int` | The Fluent Forms form being connected. |

**Return:** `array`: the feed defaults, shown in the integration settings form.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Integrations/FluentForms/Bootstrap.php:58` | `$fields` (mixed)<br>`$formId` (int) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/fluentform__defaults', function ($fields, $formId) {
    // Change $fields here, using the other arguments if needed...
    return $fields;
}, 10, 2);
```

<a id="fluent-community-fluentplayer-defaults-settings"></a>

## `fluent_community/fluentplayer_defaults_settings`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the default player settings for a FluentPlayer embed.

The filter runs last. Before it, the plugin merges its defaults with the stored FluentPlayer settings. On iOS Safari, a compatibility pass then forces `playsinline` and `preload`, and `muted` when autoplay is on. A callback can undo those corrections, which is rarely what you want. The plugin sets `loadStrategy` to `idle` on purpose, because the portal is a single-page app. If you change it, players can stay uninitialised after client-side navigation.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$settings` | `array` | Player settings such as `viewType`, `brandColor`, `aspectRatio`, `playsInline`, `loadStrategy`, and any stored overrides. |

**Return:** `array`: the settings map passed to the player.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Integrations/FluentPlayer/Http/Controllers/MediaController.php:749` | `$settings` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/fluentplayer_defaults_settings', function ($settings) {
    // Change $settings here...
    return $settings;
}, 10, 1);
```

**Related:** [`fluent_community/fluent_player/fallback_timings`](#fluent-community-fluent-player-fallback-timings)

<a id="fluent-community-support-audio-types"></a>

## `fluent_community/support_audio_types`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the audio MIME types that the FluentPlayer upload endpoint accepts.

The filter runs only when audio uploads are on in the FluentPlayer settings. With `enable_audio` off, the allowed list is empty and the filter never runs. So a callback cannot turn on audio uploads by itself. The defaults cover MP3, WAV, MP4 audio, AAC, Ogg and FLAC.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$audioTypes` | `array` | MIME type strings. |

**Return:** `array`: a flat list of MIME types.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Integrations/FluentPlayer/Bootstrap.php:202` | `array (6 items)` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/support_audio_types', function ($audioTypes) {
    // Change $audioTypes here...
    return $audioTypes;
}, 10, 1);
```

**Related:** [`fluent_community/support_video_types`](#fluent-community-support-video-types) · [`fluent_community/fluent_player/max_audios_per_post`](#fluent-community-fluent-player-max-audios-per-post)

<a id="fluent-community-support-video-types"></a>

## `fluent_community/support_video_types`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the video MIME types that the FluentPlayer upload endpoint accepts.

The default is MP4, WebM and QuickTime. The endpoint removes duplicates and joins the list into the validator's `mimetypes` rule. This is a server-side check only. The portal's upload control has its own fixed list of file extensions, so a new type here does not change what the file picker offers. Adding a type does not make WordPress accept the extension elsewhere. The browser must also be able to play it.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$videoTypes` | `array` | MIME type strings. |

**Return:** `array`: a flat list of MIME types.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Integrations/FluentPlayer/Bootstrap.php:192` | `[ 'video/mp4', 'video/webm', 'video/quicktime', ]` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/support_video_types', function ($videoTypes) {
    // Change $videoTypes here...
    return $videoTypes;
}, 10, 1);
```

**Related:** [`fluent_community/support_audio_types`](#fluent-community-support-audio-types) · [`fluent_community/video_upload_max_file_size`](#fluent-community-video-upload-max-file-size)

<a id="fluent-community-video-upload-max-file-size"></a>

## `fluent_community/video_upload_max_file_size`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the size limit for FluentPlayer media uploads, in the unit that the companion filter sets.

The default is 300. The endpoint reads it together with `fluent_community/video_upload_max_file_unit`. With the default `MB` unit, it multiplies the value by 1024 to get the kilobytes the validator expects. With `GB`, it multiplies by 1024 twice. With any other unit, it leaves the number as it is, so the validator reads it as kilobytes. This is only the plugin's own limit. PHP's `upload_max_filesize` and the web server still apply, and the endpoint checks for those separately.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$maxFileSize` | `int` | The numeric limit. 300 by default. |

**Return:** `int`: a number in the configured unit. It also appears unchanged in the error message.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Integrations/FluentPlayer/Http/Controllers/MediaController.php:61` | `300` (int) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/video_upload_max_file_size', function ($maxFileSize) {
    // Change $maxFileSize here...
    return $maxFileSize;
}, 10, 1);
```

**Related:** [`fluent_community/video_upload_max_file_unit`](#fluent-community-video-upload-max-file-unit)

<a id="fluent-community-video-upload-max-file-unit"></a>

## `fluent_community/video_upload_max_file_unit`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the unit of the FluentPlayer upload size limit.

The endpoint compares it with `MB` and `GB`, ignoring case. With any other value, the endpoint uses the size as kilobytes, unchanged. Compared with `MB`, that shrinks the limit by a factor of 1024, with no warning. The "file size must be less than" error message also shows the string, so return something readable.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$maxFileUnit` | `string` | `MB` by default. `GB` is also recognised. |

**Return:** `string`: a unit label. The endpoint treats an unknown value as kilobytes.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Integrations/FluentPlayer/Http/Controllers/MediaController.php:60` | `'MB'` (string) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/video_upload_max_file_unit', function ($maxFileUnit) {
    // Change $maxFileUnit here...
    return $maxFileUnit;
}, 10, 1);
```

**Related:** [`fluent_community/video_upload_max_file_size`](#fluent-community-video-upload-max-file-size)

<a id="fluent-community-wppayform--defaults"></a>

## `fluent_community/wppayform__defaults`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Filters the default settings of the Paymattic (WPPayForm) community integration on a form.

These are the starting values shown when an admin first sets up the integration for a form. They cover the spaces and courses to enrol in, auto-login, the welcome email and the conditional-logic block. They also cover the payment trigger and the removal triggers for subscription cancellation and refund. Pro registers the integration only when Paymattic is active. The filter does not change a form whose integration settings are already saved.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$fields` | `array` | The default integration settings. |
| 2 | `$formId` | `int` | The Paymattic form ID. |

**Return:** The default settings array.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/Integrations/Paymattic/Bootstrap.php:65` | `$fields` (mixed)<br>`$formId` (int) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/wppayform__defaults', function ($fields, $formId) {
    // Change $fields here, using the other arguments if needed...
    return $fields;
}, 10, 2);
```

