---
title: "Insights Filters"
description: "Insights filter hooks for FluentCommunity."
---

# Insights Filters

9 unique filter hooks currently map to this category, across 9 call sites.

## Hook Inventory

| Hook | Edition | Call Sites | First Source |
| --- | --- | --- | --- |
| [`fluent_community/insights/attention_items`](#fluent-community-insights-attention-items) | Core | 1 | `fluent-community/app/Services/Insights/Cards/Overview/AttentionCard.php:103` |
| [`fluent_community/insights/card_payload`](#fluent-community-insights-card-payload) | Core | 1 | `fluent-community/app/Services/Insights/Cards/AbstractCard.php:144` |
| [`fluent_community/insights/cards`](#fluent-community-insights-cards) | Core | 1 | `fluent-community/app/Services/Insights/CardRegistry.php:86` |
| [`fluent_community/insights/contributor_weights`](#fluent-community-insights-contributor-weights) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Services/Insights/Metrics/MemberMetrics.php:216` |
| [`fluent_community/insights/excluded_user_ids`](#fluent-community-insights-excluded-user-ids) | Core | 1 | `fluent-community/app/Services/Insights/Scope.php:62` |
| [`fluent_community/insights/level`](#fluent-community-insights-level) | Core | 1 | `fluent-community/app/Functions/Utility.php:1871` |
| [`fluent_community/insights/pages`](#fluent-community-insights-pages) | Core | 1 | `fluent-community/app/Services/Insights/CardRegistry.php:43` |
| [`fluent_community/insights/retention_days`](#fluent-community-insights-retention-days) | Core | 1 | `fluent-community/app/Services/Insights/Tracking/ActivityTracker.php:170` |
| [`fluent_community/insights/track_visit`](#fluent-community-insights-track-visit) | Core | 1 | `fluent-community/app/Services/Insights/Tracking/ActivityTracker.php:62` |

<a id="fluent-community-insights-attention-items"></a>

## `fluent_community/insights/attention_items`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the rows of the "Needs attention" card on the Overview page.

Core adds the queues it owns: unanswered posts, content waiting for review and members waiting for approval. Pro adds open moderation reports. Each row has `key`, `label`, `action`, `severity` (`crit`, `warn` or `info`), `hint`, `count`, `link` and a `preview` array. The card re-indexes the result with `array_values()`. So string keys help only to replace or unset an existing row inside the filter.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$items` | `array` | Rows, each `[key, label, action, severity, hint, count, link, preview[]]`. |
| 2 | `$scope` | `\FluentCommunity\App\Services\Insights\Scope` | The resolved space or course scope. Row links should respect it. |

**Return:** `array`: the rows to show. Keys are discarded.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/Insights/Cards/Overview/AttentionCard.php:103` | `$items` (mixed)<br>`$scope` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/insights/attention_items', function ($items, $scope) {
    // Change $items here, using the other arguments if needed...
    return $items;
}, 10, 2);
```

**Related:** [`fluent_community/insights/cards`](#fluent-community-insights-cards)

<a id="fluent-community-insights-card-payload"></a>

## `fluent_community/insights/card_payload`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters one card's response as the last step, after the card is computed and cached.

It runs on every card payload, including one served from the cache. `meta.cached` is already set when it runs, so a callback can tell a fresh computation from a cached one. Besides the payload, it receives the card object, the resolved `Range` and the `Scope`. That is enough to recompute or annotate a value without querying from scratch. The cache does not store your changes, so the filter applies them again on each request.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$payload` | `array` | The card's response, including its `meta` block. |
| 2 | `$card` | `\FluentCommunity\App\Services\Insights\Contracts\Card` | The card that produced it. |
| 3 | `$range` | `\FluentCommunity\App\Services\Insights\Range` | The resolved date range. |
| 4 | `$scope` | `\FluentCommunity\App\Services\Insights\Scope` | The resolved space or course scope. |

**Return:** `array`: the payload sent to the client.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/Insights/Cards/AbstractCard.php:144` | `$payload` (mixed)<br>`$this` (mixed)<br>`$range` (mixed)<br>`$scope` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/insights/card_payload', function ($payload, $card, $range, $scope) {
    // Change $payload here, using the other arguments if needed...
    return $payload;
}, 10, 4);
```

**Related:** [`fluent_community/insights/cards`](#fluent-community-insights-cards)

<a id="fluent-community-insights-cards"></a>

## `fluent_community/insights/cards`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Registers or removes Insights cards; Pro adds its own cards through this filter too.

Core passes in the Overview cards. On a `basic` install, it also passes locked stubs that stand in for the Pro cards. The Course module and Pro add their own cards through this same filter. Each entry must be a card object that extends `AbstractCard`, and the registry drops anything else. A card declares its own key, page and supported options (compare, export, a space or course scope, sorting). It also declares how to build its payload. The registry indexes cards by key, so a card with an existing key replaces the earlier one. A card on a page that does not exist, or is not available, is dropped.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$cards` | `\FluentCommunity\App\Services\Insights\Contracts\Card[]` | The registered card objects. |

**Return:** `Card[]`: the cards to register. A later key wins over an earlier one.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/Insights/CardRegistry.php:86` | `$cards` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/insights/cards', function ($cards) {
    // Change $cards here...
    return $cards;
}, 10, 1);
```

**Related:** [`fluent_community/insights/pages`](#fluent-community-insights-pages) · [`fluent_community/insights/card_payload`](#fluent-community-insights-card-payload)

<a id="fluent-community-insights-contributor-weights"></a>

## `fluent_community/insights/contributor_weights`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Filters the weight of each action in the top-contributors score.

The defaults are posts 3, comments 2 and reactions 1, so one post counts as much as three reactions. The returned array is merged over the defaults, and every value is cast to float. So a partial array changes only the keys it names, and an unknown key is ignored. The weights decide the ranking only. They do not change the underlying counts.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$weights` | `array` | `posts`, `comments` and `reactions` weights. 3, 2 and 1 by default. |

**Return:** `array`: merged over the defaults and cast to float.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Services/Insights/Metrics/MemberMetrics.php:216` | `[ 'posts' => 3, 'comments' => 2, 'reactions' => 1 ]` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/insights/contributor_weights', function ($weights) {
    // Change $weights here...
    return $weights;
}, 10, 1);
```

**Related:** [`fluent_community/insights/cards`](#fluent-community-insights-cards)

<a id="fluent-community-insights-excluded-user-ids"></a>

## `fluent_community/insights/excluded_user_ids`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the members left out of every Insights metric.

The default comes from the leaderboard's exclusion list (`fcom_leaderboard_excluded_user_ids`). So a site that already hides staff from the leaderboard also hides them from reporting. The plugin normalises the IDs to integers. Unlike `fluent_community/insights/track_visit`, this filter applies at read time and to all metrics. So a change also reshapes past ranges.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$userIds` | `int[]` | Member IDs to exclude. Defaults to the leaderboard exclusion option. |

**Return:** `int[]`: the IDs to exclude, cast to integers.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/Insights/Scope.php:62` | `is_array($leaderboardExcluded) ? $leaderboardExcluded : []` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/insights/excluded_user_ids', function ($userIds) {
    // Change $userIds here...
    return $userIds;
}, 10, 1);
```

**Related:** [`fluent_community/insights/track_visit`](#fluent-community-insights-track-visit)

<a id="fluent-community-insights-level"></a>

## `fluent_community/insights/level`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters how much of Insights an install gets: `basic` (free) or `full` (Pro).

Core returns `basic`. At `basic`, Overview and Courses (when the course module is on) show real cards. Pro returns `full`, which unlocks Engagement, Members, Spaces, Content and Moderation. Any value other than the exact string `full` counts as `basic`. So a boolean or a typo downgrades the install, with no warning. At `basic` the Pro pages are still listed. Locked card stubs fill them, so the UI can show what an upgrade adds.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$level` | `string` | `basic` or `full`. `basic` by default. |

**Return:** `string`: compared strictly with `full`. Any other value means `basic`.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Functions/Utility.php:1871` | `'basic'` (string) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/insights/level', function ($level) {
    // Change $level here...
    return $level;
}, 10, 1);
```

**Related:** [`fluent_community/insights/pages`](#fluent-community-insights-pages) · [`fluent_community/insights/cards`](#fluent-community-insights-cards)

<a id="fluent-community-insights-pages"></a>

## `fluent_community/insights/pages`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the Insights pages, before their cards are resolved.

The array is keyed by page slug. Each entry has `title`, `tier` (`free` or `pro`), `order` and an optional `available` flag. Courses and Moderation set `available` from their feature toggles. So a disabled feature hides its page without removing the registration. The registry discards a key that does not match `^[a-z0-9_-]+$`, and an entry with no title. If you add a page, register its cards on `fluent_community/insights/cards` with a matching page key. A page with no cards is not listed.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$pages` | `array` | Page slug => `[title, tier, order, available]`. |

**Return:** `array`: the page map. Invalid keys and entries without a title are dropped.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/Insights/CardRegistry.php:43` | `$pages` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/insights/pages', function ($pages) {
    // Change $pages here...
    return $pages;
}, 10, 1);
```

**Related:** [`fluent_community/insights/cards`](#fluent-community-insights-cards) · [`fluent_community/insights/level`](#fluent-community-insights-level)

<a id="fluent-community-insights-retention-days"></a>

## `fluent_community/insights/retention_days`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters how many days the plugin keeps daily activity rows before it prunes them.

The default is 761 days (about 25 months). That keeps both sides of a year-over-year comparison of the last 12 months. The value is cast to int. Any value below 1 turns pruning off and keeps every row. A lower value deletes history that cannot be rebuilt, because the daily table is the only record of visits.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$days` | `int` | Days of history to keep. 761 by default. |

**Return:** `int`: days to keep. A value below 1 keeps everything.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/Insights/Tracking/ActivityTracker.php:170` | `761` (int) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/insights/retention_days', function ($days) {
    // Change $days here...
    return $days;
}, 10, 1);
```

**Related:** [`fluent_community/insights/track_visit`](#fluent-community-insights-track-visit)

<a id="fluent-community-insights-track-visit"></a>

## `fluent_community/insights/track_visit`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Return false to stop the plugin from recording a member's visit.

It guards the only Insights metric that cannot be backfilled. FluentCommunity stores visits nowhere else. So a visit you skip here is missing from every past-range report for good. Use it on privacy-strict sites, or to leave out staff accounts. It controls the write only. It does not hide visits already recorded; `fluent_community/insights/excluded_user_ids` does that.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$track` | `bool` | Whether to record the visit. True by default. |
| 2 | `$userId` | `int` | The member whose visit is being recorded. |

**Return:** `bool`: false skips the increment.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/Insights/Tracking/ActivityTracker.php:62` | `true` (bool)<br>`(int)$userId` (int) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/insights/track_visit', function ($track, $userId) {
    // Change $track here, using the other arguments if needed...
    return $track;
}, 10, 2);
```

**Related:** [`fluent_community/insights/retention_days`](#fluent-community-insights-retention-days) · [`fluent_community/insights/excluded_user_ids`](#fluent-community-insights-excluded-user-ids)

