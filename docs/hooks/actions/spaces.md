---
title: "Spaces Actions"
description: "Spaces action hooks for FluentCommunity."
---

# Spaces Actions

14 unique action hooks currently map to this category, across 27 call sites.

## Hook Inventory

| Hook | Edition | Call Sites | First Source |
| --- | --- | --- | --- |
| [`fluent_community/space`](#fluent-community-space) | Core | 3 | `fluent-community/app/Hooks/Handlers/PortalHandler.php:444` |
| [`fluent_community/space_page/before_delete`](#fluent-community-space-page-before-delete) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Modules/SpacePages/Http/Controllers/SpacePageController.php:258` |
| [`fluent_community/space_page/created`](#fluent-community-space-page-created) | <span class="pro-badge">PRO</span> | 2 | `fluent-community-pro/app/Modules/SpacePages/Http/Controllers/SpacePageController.php:124` |
| [`fluent_community/space_page/duplicated`](#fluent-community-space-page-duplicated) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Modules/SpacePages/Http/Controllers/SpacePageController.php:314` |
| [`fluent_community/space_page/updated`](#fluent-community-space-page-updated) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Modules/SpacePages/Http/Controllers/SpacePageController.php:232` |
| [`fluent_community/space/before_delete`](#fluent-community-space-before-delete) | Core | 1 | `fluent-community/app/Http/Controllers/SpaceController.php:621` |
| [`fluent_community/space/created`](#fluent-community-space-created) | Core | 1 | `fluent-community/app/Http/Controllers/SpaceController.php:150` |
| [`fluent_community/space/deleted`](#fluent-community-space-deleted) | Core | 1 | `fluent-community/app/Services/SpaceDeletionService.php:82` |
| [`fluent_community/space/join_requested`](#fluent-community-space-join-requested) | Core | 1 | `fluent-community/app/Http/Controllers/SpaceController.php:563` |
| [`fluent_community/space/joined`](#fluent-community-space-joined) | Core <span class="edition-note">(also fired by Pro)</span> | 6 | `fluent-community-pro/app/Services/Integrations/FluentCRM/ContactAdvancedFilter.php:245` |
| [`fluent_community/space/member/role_updated`](#fluent-community-space-member-role-updated) | Core | 2 | `fluent-community/app/Http/Controllers/SpaceController.php:679` |
| [`fluent_community/space/update_meta_settings_{metaProvider}`](#fluent-community-space-update-meta-settings-metaProvider) | Core | 1 | `fluent-community/app/Http/Controllers/SpaceController.php:391` |
| [`fluent_community/space/updated`](#fluent-community-space-updated) | Core | 2 | `fluent-community/app/Http/Controllers/SpaceController.php:385` |
| [`fluent_community/space/user_left`](#fluent-community-space-user-left) | Core <span class="edition-note">(also fired by Pro)</span> | 4 | `fluent-community-pro/app/Services/Integrations/FluentCRM/ContactAdvancedFilter.php:367` |

<a id="fluent-community-space"></a>

## `fluent_community/space`

- **Type:** action
- **Edition:** Core
- **Call sites:** 3
- **When it fires:** Passes a formatted space by reference, so you can extend its data before it reaches the portal.

Core fires it with `do_action_ref_array()`, so declare the parameter as `&$space` and change the model in place. It runs on three paths: the single-space fetch, the all-spaces list, and the sidebar build when the portal renders. Each time it runs right after `formatSpaceData()`. That method adds `permissions`, `membership`, `topics` and `header_links`, and `lockscreen_config` for non-admins. It is also a list hook, so it can run dozens of times per request. Keep callbacks free of queries.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$space` | `\FluentCommunity\App\Models\Space` | The formatted space, passed by reference. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/PortalHandler.php:444` | `&$space` (Space) |
| Core | `fluent-community/app/Http/Controllers/SpaceController.php:252` | `&$space` (Space) |
| Core | `fluent-community/app/Http/Controllers/SpaceController.php:277` | `&$space` (Space) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/space', function ($space) {
    // Your code here, with $space...
}, 10, 1);
```

**Related:** [`fluent_community/space_api_response`](/hooks/filters/spaces#fluent-community-space-api-response) · [`fluent_community/space_header_links`](/hooks/filters/rendering#fluent-community-space-header-links)

<a id="fluent-community-space-page-before-delete"></a>

## `fluent_community/space_page/before_delete`

- **Type:** action
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/SpacePages/Http/Controllers/SpacePageController.php:258` | `$page` (mixed)<br>`$space` (Space) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/space_page/before_delete', function ($page, $space) {
    // Your code here, with $page and $space...
}, 10, 2);
```

<a id="fluent-community-space-page-created"></a>

## `fluent_community/space_page/created`

- **Type:** action
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 2

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/SpacePages/Http/Controllers/SpacePageController.php:124` | `$page` (mixed)<br>`$space` (Space) |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/SpacePages/Http/Controllers/SpacePageController.php:313` | `$copy` (mixed)<br>`$space` (Space) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/space_page/created', function ($page, $space) {
    // Your code here, with $page and $space...
}, 10, 2);
```

<a id="fluent-community-space-page-duplicated"></a>

## `fluent_community/space_page/duplicated`

- **Type:** action
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/SpacePages/Http/Controllers/SpacePageController.php:314` | `$copy` (mixed)<br>`$page` (mixed)<br>`$space` (Space) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/space_page/duplicated', function ($copy, $page, $space) {
    // Your code here, with $copy, $page and $space...
}, 10, 3);
```

<a id="fluent-community-space-page-updated"></a>

## `fluent_community/space_page/updated`

- **Type:** action
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/SpacePages/Http/Controllers/SpacePageController.php:232` | `$page` (mixed)<br>`$space` (Space) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/space_page/updated', function ($page, $space) {
    // Your code here, with $page and $space...
}, 10, 2);
```

<a id="fluent-community-space-before-delete"></a>

## `fluent_community/space/before_delete`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Runs just before a space and its content are deleted.

This is the last point where the space row and its membership rows exist. Right after this hook, core deletes the members and the space row. It then deletes the posts one at a time, through the same hooks as a single post delete (`fluent_community/feed/before_deleted` and `fluent_community/feed/deleted`). Those listeners also clean up each post's comments, reactions and media. Posts that do not fit in the request are deleted by a background job. Pro's space pages module deletes the space's pages from this hook.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$space` | `\FluentCommunity\App\Models\Space` | The space about to be deleted. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/SpaceController.php:621` | `$space` (Space) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/space/before_delete', function ($space) {
    // Your code here, with $space...
}, 10, 1);
```

**Related:** [`fluent_community/space/deleted`](#fluent-community-space-deleted)

<a id="fluent-community-space-created"></a>

## `fluent_community/space/created`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Runs after a new space is created, with its images claimed, its creator added as admin and its topics synced.

It fires only for spaces created through `SpaceController::create()`. Spaces made by migrations, seeders or direct model writes do not reach it. The second argument is the request payload. Core has cleaned only its `title`, `slug` and `privacy`; other keys arrive as sent. It carries fields such as `topic_ids` and image URLs that are not columns on the model.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$space` | `\FluentCommunity\App\Models\Space` | The newly created space. |
| 2 | `$data` | `array` | The creation payload from the request, with `title`, `slug` and `privacy` cleaned. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/SpaceController.php:150` | `$space` (Space)<br>`$data` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/space/created', function ($space, $data) {
    // Your code here, with $space and $data...
}, 10, 2);
```

**Related:** [`fluent_community/space/updated`](#fluent-community-space-updated)

<a id="fluent-community-space-deleted"></a>

## `fluent_community/space/deleted`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Runs after a space and all its posts have been deleted, with only the space ID.

The model and its content are gone, so capture what you need in `fluent_community/space/before_delete`. Core fires it once the last post is deleted. For a large space that happens later, in a background job, not in the delete request. A guard stops a repeated job from firing it twice. Deleting by ID uses the slug endpoint, so both routes fire it once.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$spaceId` | `int` | ID of the deleted space. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/SpaceDeletionService.php:82` | `$spaceId` (int) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/space/deleted', function ($spaceId) {
    // Your code here, with $spaceId...
}, 10, 1);
```

**Related:** [`fluent_community/space/before_delete`](#fluent-community-space-before-delete)

<a id="fluent-community-space-join-requested"></a>

## `fluent_community/space/join_requested`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires when a member's request to join a space that is not public waits for approval.

The membership row already exists with `status = pending`. The member is attached but not yet active. Only self-service joins reach it. When an admin adds a member, core creates an active row and fires `fluent_community/space/joined` instead. The later approval of this request also fires `fluent_community/space/joined`. Secret spaces refuse the join before the hook. Core emails the space admins from here. The third argument is always `self` at the only call site.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$space` | `\FluentCommunity\App\Models\Space` | The space the member asked to join. |
| 2 | `$userId` | `int` | WordPress user ID of the member who asked. |
| 3 | `$by` | `string` | How the request came about; `self` at the only current call site. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/SpaceController.php:563` | `$space` (Space)<br>`$user->ID` (int)<br>`'self'` (string) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/space/join_requested', function ($space, $userId, $by) {
    // Your code here, with $space, $userId and $by...
}, 10, 3);
```

**Related:** [`fluent_community/space/joined`](#fluent-community-space-joined) · [`fluent_community/space/join_status_for_private`](/hooks/filters/spaces#fluent-community-space-join-status-for-private)

<a id="fluent-community-space-joined"></a>

## `fluent_community/space/joined`

- **Type:** action
- **Edition:** Core <span class="edition-note">(also fired by Pro)</span>
- **Call sites:** 6
- **When it fires:** Fires once a user holds an active membership row in a community space.

Course spaces never reach this hook. `Helper::addToSpace()` sends them to `fluent_community/course/enrolled` instead. It does not fire for a join request that lands as `pending`. That fires `fluent_community/space/join_requested`, and the later approval fires this hook. Only `Helper::addToSpace()` passes the fourth argument. It passes the new row, or the existing row that it reactivated. The controller paths and the Pro FluentCRM bulk action pass three arguments, so treat the fourth as optional.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$space` | `\FluentCommunity\App\Models\Space` | The space that was joined. |
| 2 | `$userId` | `int` | WordPress user ID of the new member. |
| 3 | `$by` | `string` | How the membership came about: `self`, `by_admin`, `automation`, or an integration key. |
| 4 | `$created` | `\FluentCommunity\App\Models\SpaceUserPivot` | The membership row: new, or an existing row that `Helper::addToSpace()` reactivated. Missing on the other call sites. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Services/Integrations/FluentCRM/ContactAdvancedFilter.php:245` | `$space` (Space)<br>`$userId` (int)<br>`'by_admin'` (string) |
| Core | `fluent-community/app/Http/Controllers/SpaceController.php:565` | `$space` (Space)<br>`$user->ID` (int)<br>`'self'` (string) |
| Core | `fluent-community/app/Http/Controllers/SpaceController.php:698` | `$space` (Space)<br>`$userId` (int)<br>`'by_admin'` (string) |
| Core | `fluent-community/app/Http/Controllers/SpaceController.php:716` | `$space` (Space)<br>`$userId` (int)<br>`'by_admin'` (string) |
| Core | `fluent-community/app/Services/Helper.php:2500` | `$space` (Space)<br>`$userId` (int)<br>`$by` (mixed)<br>`$exist` (mixed) |
| Core | `fluent-community/app/Services/Helper.php:2524` | `$space` (Space)<br>`$userId` (int)<br>`$by` (mixed)<br>`$created` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/space/joined', function ($space, $userId, $by, $created) {
    // Your code here, with $space, $userId and $by and the rest...
}, 10, 4);
```

**Related:** [`fluent_community/space/user_left`](#fluent-community-space-user-left) · [`fluent_community/course/enrolled`](/hooks/actions/courses#fluent-community-course-enrolled)

<a id="fluent-community-space-member-role-updated"></a>

## `fluent_community/space/member/role_updated`

- **Type:** action
- **Edition:** Core
- **Call sites:** 2
- **When it fires:** Runs after an existing member's role in a space is changed and saved.

It fires from the admin add-member endpoint only. It fires when an admin changes an active member's role. It also fires when an admin approves a pending member with a role that differs from the stored one. In that case it fires right after `fluent_community/space/joined` for the same user, so a promotion on approval reaches both hooks. Core passes the pivot, not the user, so read `$pivot->user_id` and `$pivot->role`.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$space` | `\FluentCommunity\App\Models\Space` | The space whose membership changed. |
| 2 | `$pivot` | `\FluentCommunity\App\Models\SpaceUserPivot` | The membership row, already saved with the new role. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/SpaceController.php:679` | `$space` (Space)<br>`$pivot` (mixed) |
| Core | `fluent-community/app/Http/Controllers/SpaceController.php:701` | `$space` (Space)<br>`$pivot` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/space/member/role_updated', function ($space, $pivot) {
    // Your code here, with $space and $pivot...
}, 10, 2);
```

**Related:** [`fluent_community/space/joined`](#fluent-community-space-joined)

<a id="fluent-community-space-update-meta-settings-metaProvider"></a>

## `fluent_community/space/update_meta_settings_{metaProvider}`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Delivers the submitted values of one extra settings section on a space.

The suffix is the provider slug that the section used in `fluent_community/space/meta_fields`. The two must match, or the values never arrive. It fires once per provider in the request. By then the space itself is saved and `fluent_community/space/updated` has run. The values arrive as submitted, so sanitise them yourself. `FluentExtendApi::addMetaBox()` wires both halves up for you.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$metaData` | `array` | The submitted values of this provider's section, not sanitised. |
| 2 | `$space` | `\FluentCommunity\App\Models\Space` | The space that was updated. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/SpaceController.php:391` | `$metaData` (mixed)<br>`$space` (Space) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/space/update_meta_settings_{metaProvider}', function ($metaData, $space) {
    // Your code here, with $metaData and $space...
}, 10, 2);
```

**Related:** [`fluent_community/space/meta_fields`](/hooks/filters/spaces#fluent-community-space-meta-fields) · [`fluent_community/course/update_meta_settings_{metaProvider}`](/hooks/actions/courses#fluent-community-course-update-meta-settings-metaProvider)

<a id="fluent-community-space-updated"></a>

## `fluent_community/space/updated`

- **Type:** action
- **Edition:** Core
- **Call sites:** 2
- **When it fires:** Runs after a space is saved.

Two call sites pass different second arguments. `SpaceController::update()` passes the filtered request payload. It fires on every save through that endpoint, even when nothing changed. `BaseSpace::updateCustomData()` passes the map of changed attributes, and only when something changed. That call also needs `type == 'community'`, so updates to courses, space groups and sidebar links stay silent. A save through the controller calls `updateCustomData()` too, so it can fire the hook twice. Check what you received before you read keys from the second argument.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$space` | `\FluentCommunity\App\Models\Space` | The space after saving. |
| 2 | `$data` | `array` | Either the request payload or the changed attributes, depending on the call site. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/SpaceController.php:385` | `$space` (Space)<br>`$data` (mixed) |
| Core | `fluent-community/app/Models/BaseSpace.php:405` | `$this` (mixed)<br>`$dirty` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/space/updated', function ($space, $data) {
    // Your code here, with $space and $data...
}, 10, 2);
```

**Related:** [`fluent_community/space/created`](#fluent-community-space-created)

<a id="fluent-community-space-user-left"></a>

## `fluent_community/space/user_left`

- **Type:** action
- **Edition:** Core <span class="edition-note">(also fired by Pro)</span>
- **Call sites:** 4
- **When it fires:** Fires after a membership row is removed from a community space.

It covers members who leave, admin removals and FluentCRM removals; the `$by` argument tells them apart. An admin who declines a pending join request does not fire it. As with joining, course spaces go elsewhere: they fire `fluent_community/course/student_left`. The pivot row is already deleted when callbacks run. The core paths also rebuild the user's cached space list first. The Pro FluentCRM paths do not.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$space` | `\FluentCommunity\App\Models\Space` | The space the user left. |
| 2 | `$userId` | `int` | WordPress user ID of the member who left. |
| 3 | `$by` | `string` | What caused the removal: `self`, `by_admin`, or `automation`. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Services/Integrations/FluentCRM/ContactAdvancedFilter.php:367` | `$space` (Space)<br>`$userId` (int)<br>`'by_admin'` (string) |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Services/Integrations/FluentCRM/RemoveFromSpaceAction.php:87` | `$space` (Space)<br>`$user->ID` (int)<br>`'automation'` (string) |
| Core | `fluent-community/app/Http/Controllers/SpaceController.php:757` | `$space` (Space)<br>`$userId` (int)<br>`'by_admin'` (string) |
| Core | `fluent-community/app/Services/Helper.php:2589` | `$space` (Space)<br>`$userId` (int)<br>`$by` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/space/user_left', function ($space, $userId, $by) {
    // Your code here, with $space, $userId and $by...
}, 10, 3);
```

**Related:** [`fluent_community/space/joined`](#fluent-community-space-joined)

