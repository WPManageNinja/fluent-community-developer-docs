---
title: "Reactions Filters"
description: "Reactions filter hooks for FluentCommunity."
---

# Reactions Filters

5 unique filter hooks currently map to this category, across 6 call sites.

## Hook Inventory

| Hook | Edition | Call Sites | First Source |
| --- | --- | --- | --- |
| [`fluent_community/feed/updated_survey_config`](#fluent-community-feed-updated-survey-config) | Core | 1 | `fluent-community/app/Services/FeedsHelper.php:797` |
| [`fluent_community/reaction_notification/enabled`](#fluent-community-reaction-notification-enabled) | Core | 1 | `fluent-community/app/Hooks/Handlers/NotificationEventHandler.php:229` |
| [`fluent_community/reactions_api_response`](#fluent-community-reactions-api-response) | Core | 2 | `fluent-community/app/Http/Controllers/ReactionController.php:53` |
| [`fluent_community/survey_config_response`](#fluent-community-survey-config-response) | Core | 1 | `fluent-community/app/Http/Controllers/ReactionController.php:290` |
| [`fluent_community/survey_voters_api_response`](#fluent-community-survey-voters-api-response) | Core | 1 | `fluent-community/app/Http/Controllers/ReactionController.php:323` |

<a id="fluent-community-feed-updated-survey-config"></a>

## `fluent_community/feed/updated_survey_config`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters a survey's configuration after vote counts are calculated again and before it is stored.

Core writes the returned array straight into the post's `meta.survey_config` and saves it. So this filter changes stored data: changing `options[*].vote_counts` here changes the stored counts. It runs on every ballot, including one that only removes votes. For a change that only affects display, use `fluent_community/survey_config_response`. That filter runs later and is not stored.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$surveyConfig` | `array` | The survey configuration, including `options` with new `vote_counts`, and `end_date`. |
| 2 | `$feed` | `\FluentCommunity\App\Models\Feed` | The survey post. |
| 3 | `$userId` | `int` | WordPress user ID of the voter. |

**Return:** `array`: the configuration, written as it is to `meta.survey_config`.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/FeedsHelper.php:797` | `$surveyConfig` (mixed)<br>`$feed` (Feed)<br>`$userId` (int) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/feed/updated_survey_config', function ($surveyConfig, $feed, $userId) {
    // Change $surveyConfig here, using the other arguments if needed...
    return $surveyConfig;
}, 10, 3);
```

**Related:** [`fluent_community/survey_config_response`](#fluent-community-survey-config-response) · [`fluent_community/feed/cast_survey_vote`](/hooks/actions/reactions#fluent-community-feed-cast-survey-vote)

<a id="fluent-community-reaction-notification-enabled"></a>

## `fluent_community/reaction_notification/enabled`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Decides whether a reaction creates a notification for the author.

The default is true. Core casts the result to bool, so a string such as `no` is truthy and does not block. It runs once per reaction, for the one member who would get the notification. It runs after the reaction is stored and counted. So a `false` value blocks the notification only, never the reaction. It never runs when someone reacts to their own content.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$enabled` | `bool` | Whether to notify. True by default. |
| 2 | `$recipientId` | `int` | The author who would get the notification. |
| 3 | `$react` | `\FluentCommunity\App\Models\Reaction` | The new reaction. |
| 4 | `$feed` | `\FluentCommunity\App\Models\Feed` | The post, or the post that holds the comment. |
| 5 | `$comment` | `\FluentCommunity\App\Models\Comment&#124;null` | The comment that got the reaction, or null for a reaction on a post. |

**Return:** `bool`: cast from whatever you return.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/NotificationEventHandler.php:229` | `true` (bool)<br>`(int) $recipientId` (int)<br>`$react` (mixed)<br>`$feed` (Feed)<br>`$comment` (Comment) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/reaction_notification/enabled', function ($enabled, $recipientId, $react, $feed, $comment) {
    // Change $enabled here, using the other arguments if needed...
    return $enabled;
}, 10, 5);
```

<a id="fluent-community-reactions-api-response"></a>

## `fluent_community/reactions_api_response`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 2
- **When it fires:** Filters the list of members who liked a post or a comment.

One filter serves both endpoints: `GET /feeds/{id}/reactions` and `GET /comments/{id}/reactions`. The arguments do not tell them apart, so check the reactions themselves if you need to. The list holds only `like` reactions, at most 100, with no paging. Reactions with no profile row are left out.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$data` | `array` | Response payload with a `reactions` collection. |
| 2 | `$reactions` | `\FluentCommunity\Framework\Database\Orm\Collection` | The reactions, with `xprofile` loaded. |
| 3 | `$requestData` | `array` | The full request parameters. |

**Return:** The response payload array.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/ReactionController.php:53` | `[ 'reactions' => $reactions, ]` (array)<br>`$reactions` (mixed)<br>`$request->all()` (array) |
| Core | `fluent-community/app/Http/Controllers/ReactionController.php:104` | `[ 'reactions' => $reactions, ]` (array)<br>`$reactions` (mixed)<br>`$request->all()` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/reactions_api_response', function ($data, $reactions, $requestData) {
    // Change $data here, using the other arguments if needed...
    return $data;
}, 10, 3);
```

**Related:** [`fluent_community/survey_voters_api_response`](#fluent-community-survey-voters-api-response)

<a id="fluent-community-survey-config-response"></a>

## `fluent_community/survey_config_response`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the survey configuration returned to the voter after a vote.

It changes the response only. Unlike `fluent_community/feed/updated_survey_config`, nothing here is stored. It runs after the reload that sets `voted = true` on each option the current voter chose. So it is the right place to change what a voter sees without changing the stored counts. It runs only on the vote endpoint. A survey shown in a normal feed fetch does not pass through it.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$surveyConfig` | `array` | The survey configuration, with the voter's own `voted` flags set. |
| 2 | `$feed` | `\FluentCommunity\App\Models\Feed` | The survey post. |
| 3 | `$userId` | `int` | WordPress user ID of the voter. |

**Return:** The survey configuration array, returned under a `survey_config` key.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/ReactionController.php:290` | `$surveyConfig` (mixed)<br>`$feed` (Feed)<br>`$userId` (int) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/survey_config_response', function ($surveyConfig, $feed, $userId) {
    // Change $surveyConfig here, using the other arguments if needed...
    return $surveyConfig;
}, 10, 3);
```

**Related:** [`fluent_community/feed/updated_survey_config`](#fluent-community-feed-updated-survey-config)

<a id="fluent-community-survey-voters-api-response"></a>

## `fluent_community/survey_voters_api_response`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the list of members who voted for one survey option.

The option is identified by its slug, which the reaction's `object_type` column stores. The list holds at most 100 voters with no paging. Voters with no profile row are left out. The controller checks access against the parent post, not the survey. So anyone who can read the post can list its voters.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$data` | `array` | Response payload with a `voters` collection. |
| 2 | `$requestData` | `array` | The full request parameters. |

**Return:** The response payload array.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/ReactionController.php:323` | `$data` (mixed)<br>`$this->request->all()` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/survey_voters_api_response', function ($data, $requestData) {
    // Change $data here, using the other arguments if needed...
    return $data;
}, 10, 2);
```

**Related:** [`fluent_community/reactions_api_response`](#fluent-community-reactions-api-response)

