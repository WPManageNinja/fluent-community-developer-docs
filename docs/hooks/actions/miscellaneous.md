---
title: "Miscellaneous Actions"
description: "Miscellaneous action hooks for FluentCommunity."
---

# Miscellaneous Actions

1 unique action hook currently map to this category, across 1 call site.

## Hook Inventory

| Hook | Edition | Call Sites | First Source |
| --- | --- | --- | --- |
| [`fluent_community/update_verification_failed`](#fluent-community-update-verification-failed) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Services/PluginManager/UpdateVerifier.php:443` |

<a id="fluent-community-update-verification-failed"></a>

## `fluent_community/update_verification_failed`

- **Type:** action
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Services/PluginManager/UpdateVerifier.php:443` | `$this->slug` (mixed)<br>`$code` (mixed)<br>`$message` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/update_verification_failed', function ($slug, $code, $message) {
    // Your code here, with $slug, $code and $message...
}, 10, 3);
```

