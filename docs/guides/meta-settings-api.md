---
title: Meta Settings API
description: Add your own section to the space and course settings forms, and save its values on each space or course.
outline: [2, 3]
---

# Meta Settings API

## Introduction

The Meta Settings API lets an add-on put its own section in the settings form of a space or a course. You register the section with `FluentExtendApi::addMetaBox()`, which you get from `FluentCommunity\App\Functions\Utility::extender()`. FluentCommunity shows your fields in the portal's edit form for an existing space or course. It gets the current values from your code, and it passes the saved values back to your code to store.

For example, a Slack add-on can let each space post to its own Slack channel. Instead of building a separate admin screen, the add-on adds a "Slack Notifications" section to the space settings form. A space admin turns it on and pastes a webhook URL. The sections below build that add-on one part at a time. The [Complete Example](#complete-example) at the end puts all the parts in one file.

## Registering a Settings Section

Call `addMetaBox()` within a `fluent_community/on_wp_init` callback. It takes three arguments: a provider key, a settings array, and the object types to show the section on:

```php
use FluentCommunity\App\Functions\Utility;

add_action('fluent_community/on_wp_init', function () {
    Utility::extender()->addMetaBox('my_addon_slack', [
        'section_title'   => 'Slack Notifications',
        'fields_callback' => 'my_addon_slack_fields',
        'data_callback'   => 'my_addon_slack_data',
        'save_callback'   => 'my_addon_slack_save',
    ], ['space']);
});
```

The settings array needs all four keys: the section title and the three callbacks. If one is missing, `addMetaBox()` throws an `InvalidArgumentException`. Each callback can be any PHP callable: a function name, `[$object, 'method']`, or a closure. In a namespaced file, give the full name (`__NAMESPACE__ . '\my_addon_slack_fields'`). FluentCommunity skips a callback it cannot call without an error, so a typo in a name hides the section.

The provider key (`my_addon_slack`) identifies your section within each object type. Use a prefix that belongs to your add-on. If two add-ons use the same key, the second section replaces the first in the form, but both save callbacks still run.

### Showing the Section on Courses

The third argument accepts `space`, `course` or both. FluentCommunity ignores other values. If none is left, it registers nothing and shows no error. To show the section on both forms, change the last argument of the call above:

```php
Utility::extender()->addMetaBox('my_addon_slack', [
    // The same four keys as above...
], ['space', 'course']);
```

A course is stored as a space, so the same callbacks and the same meta helpers work for both.

## Defining the Fields

The `fields_callback` receives the space or course model and returns the fields, keyed by field name:

```php
use FluentCommunity\App\Models\BaseSpace;

function my_addon_slack_fields(BaseSpace $space)
{
    return [
        'enabled'     => [
            'type'           => 'inline_checkbox',
            'checkbox_label' => 'Post new posts from this space to Slack',
        ],
        'webhook_url' => [
            'type'        => 'text',
            'label'       => 'Slack Webhook URL',
            'placeholder' => 'https://hooks.slack.com/services/...',
            'help_text'   => 'Create an incoming webhook in Slack and paste its URL here.',
            'show_if'     => ['enabled' => 'yes'],
        ],
    ];
}
```

The section shows only when this callback returns at least one field. For example, to offer Slack only on public spaces, add this check at the top of `my_addon_slack_fields()`:

```php
if ($space->privacy !== 'public') {
    return [];
}
```

This hides the section. It does not stop a request from saving values for the space, so check the same condition where you use the values (see [Reading the Values Later](#reading-the-values-later)).

### Available Field Types

::: warning HTML in fields
FluentCommunity shows `help_text` and the `content` of a `raw_html` field as HTML. Escape anything that does not come from your own code, with `esc_html()` or `wp_kses_post()`.
:::

Every field accepts `label`, `help_text` and `show_if`. The table shows the value each field puts in the form. FluentCommunity does not check submitted values against these types.

| Type | Form value | Extra keys |
| --- | --- | --- |
| `text` | A string | `placeholder`, `data_type` (an input type such as `number`, `password` or `textarea`; default `text`) |
| `select` | The chosen option's `value`, or an array of them when `is_multiple` is `true` | `options`, `placeholder`, `is_multiple` |
| `radio` | The chosen option's `value` | `options` |
| `checkbox` | An array of the checked options' values | `options` |
| `inline_checkbox` | `'yes'` or `'no'`, unless you set `true_value` and `false_value` (non-empty strings) | `checkbox_label`, `true_value`, `false_value` |
| `date` | A date string | `placeholder`, `data_type` (default `date`), `value_format` (default `YYYY-MM-DD`; also the display format) |
| `color_picker` | A color string | None |
| `raw_html` | None (display only) | `content` |

`options` is a list of `['value' => ..., 'label' => ...]` pairs. For example, a field that lets the admin choose how much of each post to send:

```php
'message_style' => [
    'type'    => 'radio',
    'label'   => 'Message',
    'options' => [
        ['value' => 'title', 'label' => 'Title only'],
        ['value' => 'excerpt', 'label' => 'Title and a short excerpt'],
    ],
],
```

### Showing a Field Only When Needed

Add `show_if` to hide a field until other fields hold given values. In the example above, the webhook URL shows only while `enabled` is `'yes'`. Every key in `show_if` must match, and the comparison is strict: `'1'`, `1` and `true` are different values. A hidden field keeps its value and is still submitted.

## Loading the Current Values

The `data_callback` receives the same model and returns the current values, keyed like the fields:

```php
function my_addon_slack_data(BaseSpace $space)
{
    return wp_parse_args($space->getCustomMeta('_my_addon_slack', []), [
        'enabled'     => 'no',
        'webhook_url' => '',
    ]);
}
```

Return a starting value for every field that holds a value: a string for text fields and an array for `checkbox` fields and multiple selects. Never return an empty array. PHP sends it to the browser as a list instead of an object, and the form then loses every value on save.

The same users who can save the form can load it (see [Saving the Values](#saving-the-values)). They see every value you return here, including secrets such as the webhook URL.

## Saving the Values

The `save_callback` receives the submitted values and the model. It runs when a save request includes your provider key under `meta_settings`. The edit form includes it whenever your section is shown. FluentCommunity passes the values exactly as they were sent, so validate every value before you store it:

```php
function my_addon_slack_save($settings, BaseSpace $space)
{
    $settings = is_array($settings) ? $settings : [];
    $url      = is_string($settings['webhook_url'] ?? null) ? trim($settings['webhook_url']) : '';

    // Keep only real Slack incoming webhook URLs.
    if (!preg_match('#^https://hooks\.slack\.com/services/[A-Za-z0-9/]+$#', $url)) {
        $url = '';
    }

    $enabled = ($settings['enabled'] ?? 'no') === 'yes' && $url;

    $space->updateCustomMeta('_my_addon_slack', [
        'enabled'     => $enabled ? 'yes' : 'no',
        'webhook_url' => $url,
    ]);
}
```

Community admins and the space's own admins can save a space's form. For a course, users with the course admin permission can save it, and so can course creators for the courses they created. Your callback itself has no permission check, so it trusts that request.

FluentCommunity ignores the return value of your callback. Your callback cannot stop the save or show an error message, so store a safe value instead, as the example does with an invalid URL.

## Reading the Values Later

Read the stored values anywhere you have the space or course model. For example, the Slack add-on sends each new published post from the [`fluent_community/feed/created`](/hooks/actions/feeds#fluent-community-feed-created) action. It queues the request as a background job with [Action Scheduler](https://actionscheduler.org/), which FluentCommunity includes, so the member does not wait for Slack:

```php
use FluentCommunity\App\Models\Feed;

add_action('fluent_community/feed/created', function (Feed $feed) {
    $space = $feed->space;

    if (!$space || $feed->status !== 'published' || $space->privacy !== 'public') {
        return;
    }

    $slack = $space->getCustomMeta('_my_addon_slack', []);

    if (($slack['enabled'] ?? 'no') !== 'yes' || empty($slack['webhook_url'])) {
        return;
    }

    as_enqueue_async_action('my_addon_slack_send', [$space->id, $feed->id]);
}, 10, 1);
```

The action also fires for unlisted posts, so the example checks for `published`. A post without a space, such as a post on the member's own feed, has no `space`.

The job reads the values again and sends the post. Slack reads `&`, `<` and `>` as markup, so the job escapes them. Without that, a member could notify the whole channel by writing `<!channel>` in a post title:

```php
use FluentCommunity\App\Models\Feed;
use FluentCommunity\App\Models\Space;

add_action('my_addon_slack_send', function ($spaceId, $feedId) {
    $space = Space::find($spaceId);
    $feed  = Feed::find($feedId);

    if (!$space || !$feed) {
        return;
    }

    $slack = $space->getCustomMeta('_my_addon_slack', []);
    $text  = $feed->title ?: wp_trim_words((string) $feed->message, 30);

    if (($slack['enabled'] ?? 'no') !== 'yes' || empty($slack['webhook_url']) || $text === '') {
        return;
    }

    wp_safe_remote_post($slack['webhook_url'], [
        'headers' => ['Content-Type' => 'application/json'],
        'body'    => wp_json_encode([
            'text' => str_replace(['&', '<', '>'], ['&amp;', '&lt;', '&gt;'], $text),
        ]),
    ]);
}, 10, 2);
```

`wp_safe_remote_post()` refuses requests to local and private network addresses.

`getCustomMeta()` and `updateCustomMeta()` read and write the `fcom_meta` table for you. Use them instead of querying the table.

## How It Works

`addMetaBox()` registers one filter and one action for each object type. For the provider key `my_addon_slack` on spaces, they are:

- [`fluent_community/space/meta_fields`](/hooks/filters/spaces#fluent-community-space-meta-fields) adds your section and its current values to the form.
- [`fluent_community/space/update_meta_settings_my_addon_slack`](/hooks/actions/spaces#fluent-community-space-update-meta-settings-metaProvider) calls your `save_callback`. It fires when the save request includes `my_addon_slack`, after `fluent_community/space/updated`.

Courses use the same hooks with `course` in place of `space`. Hook these directly only if you need something `addMetaBox()` does not offer. For example, the course filter also receives the request data as a third argument, which `addMetaBox()` does not pass on.

The form loads the sections from [Get Space Meta Settings](/restapi/operations/spaces/get-space-meta-settings) and [Get Course Meta Settings](/restapi/operations/courses/get-course-meta-settings).

## Complete Example

The whole Slack add-on, as one plugin file:

```php
<?php
/**
 * Plugin Name: My Add-on: Slack Notifications
 */

use FluentCommunity\App\Functions\Utility;
use FluentCommunity\App\Models\BaseSpace;
use FluentCommunity\App\Models\Feed;
use FluentCommunity\App\Models\Space;

add_action('fluent_community/on_wp_init', function () {
    Utility::extender()->addMetaBox('my_addon_slack', [
        'section_title'   => 'Slack Notifications',
        'fields_callback' => 'my_addon_slack_fields',
        'data_callback'   => 'my_addon_slack_data',
        'save_callback'   => 'my_addon_slack_save',
    ], ['space']);
});

function my_addon_slack_fields(BaseSpace $space)
{
    if ($space->privacy !== 'public') {
        return [];
    }

    return [
        'enabled'     => [
            'type'           => 'inline_checkbox',
            'checkbox_label' => 'Post new posts from this space to Slack',
        ],
        'webhook_url' => [
            'type'        => 'text',
            'label'       => 'Slack Webhook URL',
            'placeholder' => 'https://hooks.slack.com/services/...',
            'help_text'   => 'Create an incoming webhook in Slack and paste its URL here.',
            'show_if'     => ['enabled' => 'yes'],
        ],
    ];
}

function my_addon_slack_data(BaseSpace $space)
{
    return wp_parse_args($space->getCustomMeta('_my_addon_slack', []), [
        'enabled'     => 'no',
        'webhook_url' => '',
    ]);
}

function my_addon_slack_save($settings, BaseSpace $space)
{
    $settings = is_array($settings) ? $settings : [];
    $url      = is_string($settings['webhook_url'] ?? null) ? trim($settings['webhook_url']) : '';

    if (!preg_match('#^https://hooks\.slack\.com/services/[A-Za-z0-9/]+$#', $url)) {
        $url = '';
    }

    $enabled = ($settings['enabled'] ?? 'no') === 'yes' && $url;

    $space->updateCustomMeta('_my_addon_slack', [
        'enabled'     => $enabled ? 'yes' : 'no',
        'webhook_url' => $url,
    ]);
}

add_action('fluent_community/feed/created', function (Feed $feed) {
    $space = $feed->space;

    if (!$space || $feed->status !== 'published' || $space->privacy !== 'public') {
        return;
    }

    $slack = $space->getCustomMeta('_my_addon_slack', []);

    if (($slack['enabled'] ?? 'no') !== 'yes' || empty($slack['webhook_url'])) {
        return;
    }

    as_enqueue_async_action('my_addon_slack_send', [$space->id, $feed->id]);
}, 10, 1);

add_action('my_addon_slack_send', function ($spaceId, $feedId) {
    $space = Space::find($spaceId);
    $feed  = Feed::find($feedId);

    if (!$space || !$feed) {
        return;
    }

    $slack = $space->getCustomMeta('_my_addon_slack', []);
    $text  = $feed->title ?: wp_trim_words((string) $feed->message, 30);

    if (($slack['enabled'] ?? 'no') !== 'yes' || empty($slack['webhook_url']) || $text === '') {
        return;
    }

    wp_safe_remote_post($slack['webhook_url'], [
        'headers' => ['Content-Type' => 'application/json'],
        'body'    => wp_json_encode([
            'text' => str_replace(['&', '<', '>'], ['&amp;', '&lt;', '&gt;'], $text),
        ]),
    ]);
}, 10, 2);
```

## Debugging

If your section does not appear:

1. Edit an existing space, not a new one.
2. Check that the object type is in the third argument of `addMetaBox()`.
3. Check that each callback name is right. A name PHP cannot call fails without an error.
4. Check that `fields_callback` returns at least one field for that space.
5. Open the browser's network panel and look at the `meta-settings` response. Your provider key should be in `meta_settings`. The value is `null` when no section is registered.

If a field shows as a block of raw data, its `type` is not one of the [available field types](#available-field-types).

If your values do not save:

1. Change a value and save the form.
2. In the network panel, open the save request. Your provider key and values should be under `meta_settings`.
3. Reload the edit form. The value should come back from your `data_callback`. If it does not, check the meta key in your save and data callbacks, and check that `data_callback` does not return an empty array.
