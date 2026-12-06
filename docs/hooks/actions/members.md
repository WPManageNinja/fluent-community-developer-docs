---
title: "Members Actions"
description: "Members action hooks for FluentCommunity."
---

# Members Actions

22 unique action hooks currently map to this category, across 31 call sites.

## Hook Inventory

| Hook | Edition | Call Sites | First Source |
| --- | --- | --- | --- |
| [`fluent_community_sync_user_points`](#fluent-community-sync-user-points) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Modules/LeaderBoard/LeaderBoardModule.php:96` |
| [`fluent_community/after_sync_bp_users`](#fluent-community-after-sync-bp-users) | Core | 2 | `fluent-community/app/Hooks/CLI/BuddyPressMigrator.php:155` |
| [`fluent_community/before_unblocking_user`](#fluent-community-before-unblocking-user) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Http/Controllers/FollowController.php:207` |
| [`fluent_community/before_unfollowing_user`](#fluent-community-before-unfollowing-user) | <span class="pro-badge">PRO</span> | 2 | `fluent-community-pro/app/Http/Controllers/FollowController.php:78` |
| [`fluent_community/blocked_user`](#fluent-community-blocked-user) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Http/Controllers/FollowController.php:178` |
| [`fluent_community/followed_user`](#fluent-community-followed-user) | <span class="pro-badge">PRO</span> | 2 | `fluent-community-pro/app/Http/Controllers/FollowController.php:49` |
| [`fluent_community/managed/after_remove`](#fluent-community-managed-after-remove) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Http/Controllers/ProAdminController.php:154` |
| [`fluent_community/manager/added`](#fluent-community-manager-added) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Http/Controllers/ProAdminController.php:129` |
| [`fluent_community/manager/after_remove`](#fluent-community-manager-after-remove) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Http/Controllers/ProAdminController.php:153` |
| [`fluent_community/manager/before_remove`](#fluent-community-manager-before-remove) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Http/Controllers/ProAdminController.php:149` |
| [`fluent_community/manager/updated`](#fluent-community-manager-updated) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Http/Controllers/ProAdminController.php:112` |
| [`fluent_community/member/content_purged`](#fluent-community-member-content-purged) | Core | 1 | `fluent-community/app/Services/MemberContentPurgeService.php:162` |
| [`fluent_community/member/update_flag`](#fluent-community-member-update-flag) | Core | 1 | `fluent-community/app/Http/Controllers/MembersController.php:314` |
| [`fluent_community/members_query_ref`](#fluent-community-members-query-ref) | Core | 2 | `fluent-community/app/Http/Controllers/MembersController.php:151` |
| [`fluent_community/mention_members_query_ref`](#fluent-community-mention-members-query-ref) | Core | 1 | `fluent-community/app/Http/Controllers/MembersController.php:92` |
| [`fluent_community/profile_deactivated`](#fluent-community-profile-deactivated) | Core | 1 | `fluent-community/app/Http/Controllers/ProfileController.php:188` |
| [`fluent_community/reactivate_account`](#fluent-community-reactivate-account) | Core | 1 | `fluent-community/app/Hooks/Handlers/PortalHandler.php:253` |
| [`fluent_community/space_members_query_ref`](#fluent-community-space-members-query-ref) | Core | 2 | `fluent-community/app/Http/Controllers/SpaceController.php:453` |
| [`fluent_community/track_activity`](#fluent-community-track-activity) | Core | 3 | `fluent-community/app/Hooks/Handlers/ActivityMonitorHandler.php:81` |
| [`fluent_community/update_profile_link_providers`](#fluent-community-update-profile-link-providers) | Core | 1 | `fluent-community/app/Http/Controllers/AdminController.php:695` |
| [`fluent_community/user_level_upgraded`](#fluent-community-user-level-upgraded) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Modules/LeaderBoard/LeaderBoardModule.php:111` |
| [`fluent_community/user_points_updated`](#fluent-community-user-points-updated) | Core <span class="edition-note">(also fired by Pro)</span> | 3 | `fluent-community-pro/app/Modules/LeaderBoard/Http/Controllers/LeaderBoardController.php:82` |

<a id="fluent-community-sync-user-points"></a>

## `fluent_community_sync_user_points`

- **Type:** action
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Fires as an Action Scheduler task that recalculates leaderboard points for a batch of members.

::: info Scheduled job
This action is not fired inline. It is registered as a recurring background job
and runs on a schedule, so the source below is where the job is *scheduled*, not
where it fires. Hook it with `add_action()` as usual.
:::

This hook is Pro only and belongs to the leaderboard module. Its name has no `fluent_community/` prefix. The handler also runs on `fluent_community_daily_jobs` and skips the run when today's sync is already done. It reads up to 100 members per batch and stores its cursor in the `last_leaderboard_synced_user_id` option. It keeps going for about 45 seconds of the request, then queues this action again. So one sync can fire the hook many times. The hook takes no arguments. Each recalculation that changes a member's total fires `fluent_community/user_points_updated`.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/LeaderBoard/LeaderBoardModule.php:96` | No parameters |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community_sync_user_points', function () {
    // Your code here...
}, 10, 0);
```

**Related:** [`fluent_community/user_points_updated`](#fluent-community-user-points-updated) · [`fluent_community_daily_jobs`](/hooks/actions/settings#fluent-community-daily-jobs)

<a id="fluent-community-after-sync-bp-users"></a>

## `fluent_community/after_sync_bp_users`

- **Type:** action
- **Edition:** Core
- **Call sites:** 2
- **When it fires:** Fires after a batch of BuddyPress users is migrated into FluentCommunity.

There are two call sites: the WP-CLI migrator and the admin migration screen. Both fire once per batch, not once per migration. The migration repeats batches until every user is done, so expect many calls. `BPMigratorHelper::syncUser()` has already created the profiles. Pro uses this action to copy BuddyPress follower relationships.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$users` | `\FluentCommunity\Framework\Database\Orm\Collection` | The `User` models synced in this batch. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/CLI/BuddyPressMigrator.php:155` | `$users` (array) |
| Core | `fluent-community/Modules/Migrations/Http/Controllers/BPMigrationController.php:179` | `$users` (array) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/after_sync_bp_users', function ($users) {
    // Your code here, with $users...
}, 10, 1);
```

<a id="fluent-community-before-unblocking-user"></a>

## `fluent_community/before_unblocking_user`

- **Type:** action
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Fires just before a member lifts a block.

The row still exists when callbacks run; the handler deletes it on the next line. Unblocking deletes the row. It does not restore it to level 1, so the old follow relationship is lost and no follow action fires afterwards.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$follow` | `\FluentCommunityPro\App\Models\Follow` | The level-0 follow row about to be deleted. |
| 2 | `$xProfile` | `\FluentCommunity\App\Models\XProfile` | Profile of the user being unblocked. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Http/Controllers/FollowController.php:207` | `$follow` (mixed)<br>`$xProfile` (XProfile) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/before_unblocking_user', function ($follow, $xProfile) {
    // Your code here, with $follow and $xProfile...
}, 10, 2);
```

**Related:** [`fluent_community/blocked_user`](#fluent-community-blocked-user)

<a id="fluent-community-before-unfollowing-user"></a>

## `fluent_community/before_unfollowing_user`

- **Type:** action
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 2
- **When it fires:** Fires just before a follow relationship is deleted.

Two endpoints fire it: `POST /profile/{username}/unfollow`, and `POST /profile/{userId}/toggle-follow` when the toggle means "unfollow". The row still exists when callbacks run. This is the last chance to read it, because the handler calls `$follow->delete()` on the next line. There is no matching "after" action.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$follow` | `\FluentCommunityPro\App\Models\Follow` | The follow row about to be deleted. |
| 2 | `$xProfile` | `\FluentCommunity\App\Models\XProfile` | Profile of the user being unfollowed. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Http/Controllers/FollowController.php:78` | `$follow` (mixed)<br>`$xProfile` (XProfile) |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Http/Controllers/FollowController.php:115` | `$follow` (mixed)<br>`$xProfile` (XProfile) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/before_unfollowing_user', function ($follow, $xProfile) {
    // Your code here, with $follow and $xProfile...
}, 10, 2);
```

**Related:** [`fluent_community/followed_user`](#fluent-community-followed-user)

<a id="fluent-community-blocked-user"></a>

## `fluent_community/blocked_user`

- **Type:** action
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Fires after one member blocks another.

The plugin stores a block as a Follow row with level 0. The action fires when the handler creates a new row, and when it demotes an existing follow to a block. It also fires again when the row is already a block. This is a block between members, not a moderation action. The endpoint refuses when the target has community moderator access. It also refuses when the caller is a moderator.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$follow` | `\FluentCommunityPro\App\Models\Follow` | The follow row now at level 0. |
| 2 | `$xProfile` | `\FluentCommunity\App\Models\XProfile` | Profile of the blocked user. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Http/Controllers/FollowController.php:178` | `$follow` (mixed)<br>`$xProfile` (XProfile) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/blocked_user', function ($follow, $xProfile) {
    // Your code here, with $follow and $xProfile...
}, 10, 2);
```

**Related:** [`fluent_community/before_unblocking_user`](#fluent-community-before-unblocking-user)

<a id="fluent-community-followed-user"></a>

## `fluent_community/followed_user`

- **Type:** action
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 2
- **When it fires:** Fires right after one member starts following another.

Two endpoints fire it: `POST /profile/{username}/follow`, and `POST /profile/{userId}/toggle-follow` when the toggle means "follow". The handler has already inserted the Follow row with its default level of 1, so a callback can read `$follow->id`. It does not fire when a block is lifted. It never fires for a self-follow. It also never fires when a Follow row already exists for the pair, and a block is such a row (level 0).

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$follow` | `\FluentCommunityPro\App\Models\Follow` | The newly created follow row (`follower_id`, `followed_id`, `level`). |
| 2 | `$xProfile` | `\FluentCommunity\App\Models\XProfile` | Profile of the user being followed. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Http/Controllers/FollowController.php:49` | `$follow` (mixed)<br>`$xProfile` (XProfile) |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Http/Controllers/FollowController.php:122` | `$follow` (mixed)<br>`$xProfile` (XProfile) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/followed_user', function ($follow, $xProfile) {
    // Your code here, with $follow and $xProfile...
}, 10, 2);
```

**Related:** [`fluent_community/before_unfollowing_user`](#fluent-community-before-unfollowing-user) · [`fluent_community/blocked_user`](#fluent-community-blocked-user)

<a id="fluent-community-managed-after-remove"></a>

## `fluent_community/managed/after_remove`

- **Type:** action
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Fires after a user's community manager roles are deleted. Deprecated since 2.8.1.

::: warning Deprecated
This hook is fired through `do_action_deprecated()` as of 2.8.1. Use `fluent_community/manager/after_remove` instead.
:::

Pro fires it with `do_action_deprecated()`, so a callback triggers a deprecation notice. Use `fluent_community/manager/after_remove` instead. That action fires on the line before, with the same argument. Both run after the role row is deleted. This is the pair of `manager/before_remove`.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$user` | `\FluentCommunity\App\Models\User` | The demoted user. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Http/Controllers/ProAdminController.php:154` | `$user` (User) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/managed/after_remove', function ($user) {
    // Your code here, with $user...
}, 10, 1);
```

**Related:** [`fluent_community/manager/before_remove`](#fluent-community-manager-before-remove)

<a id="fluent-community-manager-added"></a>

## `fluent_community/manager/added`

- **Type:** action
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Fires when a user gets community manager roles for the first time.

It fires only on the first assignment. Updating an existing manager fires `fluent_community/manager/updated` instead. The roles array is already normalised. If it contains `admin`, the list becomes `["admin"]`. If it contains `course_admin`, the handler drops `course_creator`.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$user` | `\FluentCommunity\App\Models\User` | The user, with `community_role` freshly loaded. |
| 2 | `$roles` | `array` | Normalised list of role slugs. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Http/Controllers/ProAdminController.php:129` | `$user` (User)<br>`$roles` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/manager/added', function ($user, $roles) {
    // Your code here, with $user and $roles...
}, 10, 2);
```

**Related:** [`fluent_community/manager/updated`](#fluent-community-manager-updated) · [`fluent_community/manager/before_remove`](#fluent-community-manager-before-remove)

<a id="fluent-community-manager-after-remove"></a>

## `fluent_community/manager/after_remove`

- **Type:** action
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Http/Controllers/ProAdminController.php:153` | `$user` (User) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/manager/after_remove', function ($user) {
    // Your code here, with $user...
}, 10, 1);
```

<a id="fluent-community-manager-before-remove"></a>

## `fluent_community/manager/before_remove`

- **Type:** action
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Fires just before a user's community manager roles are deleted.

The `community_role` relation is still readable here. This is the only place to see which roles the handler is removing. The paired after-action, `fluent_community/manager/after_remove`, runs once the row is gone. Pro also fires the deprecated name `fluent_community/managed/after_remove` right after it.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$user` | `\FluentCommunity\App\Models\User` | The manager being demoted, with `community_role` still loaded. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Http/Controllers/ProAdminController.php:149` | `$user` (User) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/manager/before_remove', function ($user) {
    // Your code here, with $user...
}, 10, 1);
```

**Related:** [`fluent_community/managed/after_remove`](#fluent-community-managed-after-remove)

<a id="fluent-community-manager-updated"></a>

## `fluent_community/manager/updated`

- **Type:** action
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Fires when an existing community manager's roles change.

A value comparison guards it, so saving the same set of roles again fires nothing. The roles are already normalised in the same way as on add.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$user` | `\FluentCommunity\App\Models\User` | The manager being updated. |
| 2 | `$roles` | `array` | The new normalised list of role slugs. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Http/Controllers/ProAdminController.php:112` | `$user` (User)<br>`$roles` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/manager/updated', function ($user, $roles) {
    // Your code here, with $user and $roles...
}, 10, 2);
```

**Related:** [`fluent_community/manager/added`](#fluent-community-manager-added)

<a id="fluent-community-member-content-purged"></a>

## `fluent_community/member/content_purged`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires once after a content purge of a member has finished.

Two flows start a purge. An administrator can ban a member and choose the content to delete; the member is blocked before the purge starts. When a WordPress user is deleted, core purges that user's posts. Large purges continue in Action Scheduler jobs, so the hook can fire in a later background request. It fires only after every row of every chosen type is deleted. A callback cannot stop or change the purge. Use it to clean up data that the purge does not know about. For example, Pro deletes the member's course reviews when posts were purged. The types are the merged set for the purge. A purge that was still running keeps its own types, so the set can be wider than one request asked for.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$userId` | `int` | The member whose content was deleted. |
| 2 | `$types` | `string[]` | The kinds of content purged: `posts`, `comments`, `messages`, `course_progress`. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/MemberContentPurgeService.php:162` | `$userId` (int)<br>`$types` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/member/content_purged', function ($userId, $types) {
    // Your code here, with $userId and $types...
}, 10, 2);
```

**Related:** [`fluent_community/course_review/deleted`](/hooks/actions/courses#fluent-community-course-review-deleted)

<a id="fluent-community-member-update-flag"></a>

## `fluent_community/member/update_flag`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires when an administrator sets or clears a member's moderation flag from the admin quick actions.

It fires only when the request contains `is_flagged`, and after the profile is saved. A callback cannot stop the update. Core stores nothing itself. Pro's moderation module writes the flag, and it listens only while content moderation is on. A flagged member's new posts and comments need approval. On a site without Pro, or with content moderation off, the request still reports success. The flag is never recorded.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$user` | `\\FluentCommunity\\App\\Models\\User` | The member being flagged or unflagged. |
| 2 | `$isFlagged` | `bool` | `true` when the request asked for the flag. Core sets it from the exact string `yes`. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/MembersController.php:314` | `$wpUser` (User)<br>`$isFlagged` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/member/update_flag', function ($user, $isFlagged) {
    // Your code here, with $user and $isFlagged...
}, 10, 2);
```

<a id="fluent-community-members-query-ref"></a>

## `fluent_community/members_query_ref`

- **Type:** action
- **Edition:** Core
- **Call sites:** 2
- **When it fires:** Passes a member query by reference before it runs.

The plugin fires it with `do_action_ref_array()`. Take `&$query` and change it; any return value is ignored. In the members directory, it runs after sorting, search and status scoping, and right before `paginate()`. Global search fires it too, from `MemberSearchProvider`. There it runs before ordering and the offset and limit. `$requestData` then holds only `search` and `is_global_search` (true). The mention-autocomplete branch of the directory endpoint returns earlier and never reaches this hook. So a change here does not affect who can be @-mentioned.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$members` | `\FluentCommunity\Framework\Database\Orm\Builder` | The XProfile query, passed by reference. |
| 2 | `$requestData` | `array` | The full request parameters. From global search, only `search` and `is_global_search`. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/MembersController.php:151` | `&$members` (mixed)<br>`$request->all()` (array) |
| Core | `fluent-community/app/Services/Search/Providers/MemberSearchProvider.php:42` | `&$membersQuery` (mixed)<br>`$requestData` (array) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/members_query_ref', function ($members, $requestData) {
    // Your code here, with $members and $requestData...
}, 10, 2);
```

**Related:** [`fluent_community/members_api_response`](/hooks/filters/members#fluent-community-members-api-response) · [`fluent_community/mention_members_api_response`](/hooks/filters/members#fluent-community-mention-members-api-response)

<a id="fluent-community-mention-members-query-ref"></a>

## `fluent_community/mention_members_query_ref`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires with the query that finds member suggestions while someone types a mention.

The query arrives by reference, just before the handler fetches ten suggestions. Every access rule is already applied at that point. The caller must be logged in. When the request names a space, the caller must belong to it, and the query is limited to that space's active members. Without a space, a caller who cannot view the members page only sees people who share a space with them. These clauses control who can be mentioned. If you remove them, you expose members. A limit you add here has no effect, because the handler applies a limit of ten right after. This hook is separate from the general member list hook on purpose. A callback written for the member list does not change mention suggestions.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$query` | `\FluentCommunity\Framework\Database\Orm\Builder` | The profile query, by reference. |
| 2 | `$requestData` | `array` | The request payload. |
| 3 | `$space` | `\FluentCommunity\App\Models\BaseSpace&#124;null` | The space the mention is made in, or `null` when the request names no space. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/MembersController.php:92` | `&$members` (mixed)<br>`$request->all()` (array)<br>`$space` (Space) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/mention_members_query_ref', function ($query, $requestData, $space) {
    // Your code here, with $query, $requestData and $space...
}, 10, 3);
```

**Related:** [`fluent_community/space_members_query_ref`](#fluent-community-space-members-query-ref)

<a id="fluent-community-profile-deactivated"></a>

## `fluent_community/profile_deactivated`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires when a member deactivates their community profile.

Deactivation sets `xprofile.status` to an empty string, not to a `deactivated` value. It also stores `_fcom_deactivated_at` on the WordPress user. The WordPress account itself does not change. It needs either the `can_deactive_account` privacy setting or site-admin rights. The profile is already saved when the hook runs. Reactivation fires `fluent_community/reactivate_account`.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$xprofile` | `\FluentCommunity\App\Models\XProfile` | The profile, already saved with an empty status. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/ProfileController.php:188` | `$xprofile` (XProfile) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/profile_deactivated', function ($xprofile) {
    // Your code here, with $xprofile...
}, 10, 1);
```

**Related:** [`fluent_community/reactivate_account`](#fluent-community-reactivate-account)

<a id="fluent-community-reactivate-account"></a>

## `fluent_community/reactivate_account`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires when a member reactivates a profile they deactivated.

The member reaches it through the portal action URL, not the REST API. It fires only when three checks pass: the nonce is valid, the status is empty, and the `can_deactive_account` privacy setting is still on. If you turn that setting off, deactivated members cannot come back. The profile is already saved as `active`. The handler deletes the `_fcom_deactivated_at` user meta right after the hook. The request then redirects to the portal home.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$xprofile` | `\FluentCommunity\App\Models\XProfile` | The profile, already saved as active. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/PortalHandler.php:253` | `$xprofile` (XProfile) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/reactivate_account', function ($xprofile) {
    // Your code here, with $xprofile...
}, 10, 1);
```

**Related:** [`fluent_community/profile_deactivated`](#fluent-community-profile-deactivated)

<a id="fluent-community-space-members-query-ref"></a>

## `fluent_community/space_members_query_ref`

- **Type:** action
- **Edition:** Core
- **Call sites:** 2
- **When it fires:** Fires with the query behind a space's member list or its join requests, before pagination.

One hook name covers two different queries, and only one runs in a request. The join request query runs when the viewer can approve members and asked for the `pending` status. The active member query runs in every other case. Check the requested status to tell them apart. Otherwise a callback written for one query also changes the other. The active member query sometimes joins the profile table for sorting. Qualify your column names, for example `fcom_space_user.user_id`, because an unqualified column can be ambiguous. The hook fires after the view-members permission check and just before pagination. A limit you add here conflicts with the paginator. To change the output, use the matching response filter. Use this hook for the query only.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$query` | `\FluentCommunity\Framework\Database\Orm\Builder` | The membership query, by reference. |
| 2 | `$requestData` | `array` | The request payload, including the requested status. |
| 3 | `$space` | `\FluentCommunity\App\Models\Space` | The space whose members are listed. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/SpaceController.php:453` | `&$pendingRequests` (array)<br>`$request->all()` (array)<br>`$space` (Space) |
| Core | `fluent-community/app/Http/Controllers/SpaceController.php:495` | `&$spaceMembers` (mixed)<br>`$request->all()` (array)<br>`$space` (Space) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/space_members_query_ref', function ($query, $requestData, $space) {
    // Your code here, with $query, $requestData and $space...
}, 10, 3);
```

**Related:** [`fluent_community/mention_members_query_ref`](#fluent-community-mention-members-query-ref) · [`fluent_community/space_members_api_response`](/hooks/filters/members#fluent-community-space-members-api-response)

<a id="fluent-community-track-activity"></a>

## `fluent_community/track_activity`

- **Type:** action
- **Edition:** Core
- **Call sites:** 3
- **When it fires:** Fires with no arguments when the current user does something that should refresh their last-seen timestamp.

It fires after a post or comment activity row is written, and on every portal ticker poll. It carries no payload. The handler finds the current profile itself. It debounces the write, so `last_activity` changes at most once every five minutes by default (see `fluent_community/track_activity_throttle_seconds`). Do not use it as a content event; use the specific content hooks for that.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/ActivityMonitorHandler.php:81` | No parameters |
| Core | `fluent-community/app/Hooks/Handlers/ActivityMonitorHandler.php:103` | No parameters |
| Core | `fluent-community/app/Http/Controllers/FeedsController.php:1262` | No parameters |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/track_activity', function () {
    // Your code here...
}, 10, 0);
```

**Related:** [`fluent_community/feed/created`](/hooks/actions/feeds#fluent-community-feed-created) · [`fluent_community/comment_added`](/hooks/actions/comments#fluent-community-comment-added)

<a id="fluent-community-update-profile-link-providers"></a>

## `fluent_community/update_profile_link_providers`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires with the social link providers that an administrator has enabled.

The free plugin does not save this setting itself. The endpoint checks the submitted keys against the known providers, fires the hook and returns a success message. Pro saves the `enabled_profile_link_keys` option from a callback. Without Pro, the setting seems to save but has no effect. The payload is a list of provider keys, not a map. The keys that pass the check keep their original array indexes.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$config` | `array` | The enabled provider keys, filtered against the registered providers. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/AdminController.php:695` | `$config` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/update_profile_link_providers', function ($config) {
    // Your code here, with $config...
}, 10, 1);
```

**Related:** [`fluent_community/social_link_providers`](/hooks/filters/members#fluent-community-social-link-providers) · [`fluent_community/profile_link_providers_api_response`](/hooks/filters/members#fluent-community-profile-link-providers-api-response)

<a id="fluent-community-user-level-upgraded"></a>

## `fluent_community/user_level_upgraded`

- **Type:** action
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Fires when a member's point total moves them into a higher leaderboard level.

It fires only on a real level change, not on every point change. The handler first checks that the new total is above the old level's `max_points`. It then checks that the level slug is different. It listens to `fluent_community/user_points_updated`. So it can fire from any point recalculation, such as the hourly renewal or the daily sync job, not only from live activity. It works in one direction only; there is no downgrade action. It needs the `leader_board_module` feature. FluentCRM automations use it as a trigger.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$xprofile` | `\FluentCommunity\App\Models\XProfile` | The member who levelled up, with the new `total_points` already saved. |
| 2 | `$newLevel` | `array` | The new level: `title`, `tagline`, `slug`, `level`, `min_points`, `max_points`. |
| 3 | `$oldLevel` | `array` | The previous level, same shape. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/LeaderBoard/LeaderBoardModule.php:111` | `$xprofile` (XProfile)<br>`$newLevel` (mixed)<br>`$oldLevel` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/user_level_upgraded', function ($xprofile, $newLevel, $oldLevel) {
    // Your code here, with $xprofile, $newLevel and $oldLevel...
}, 10, 3);
```

**Related:** [`fluent_community/leaderboard_api_response`](/hooks/filters/members#fluent-community-leaderboard-api-response)

<a id="fluent-community-user-points-updated"></a>

## `fluent_community/user_points_updated`

- **Type:** action
- **Edition:** Core <span class="edition-note">(also fired by Pro)</span>
- **Call sites:** 3
- **When it fires:** Fires after a member's total leaderboard points are recalculated to a different value.

There are three call sites. `LeaderBoardHelper::maybeRenewPoints()` caches the result for an hour per user. It fires there at most once an hour per member, on any change up or down. The leaderboard listing and the WP-CLI command `recalculate_user_points` fire it only when the new total is higher than the stored one. The profile is already saved with the new total. `$oldPoints` is the only way to see the change. Pro's leaderboard listens here to detect level changes.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$xprofile` | `\FluentCommunity\App\Models\XProfile` | The member profile, already saved with the new total. |
| 2 | `$oldPoints` | `int` | The point total before the recalculation. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/LeaderBoard/Http/Controllers/LeaderBoardController.php:82` | `$profileModel` (mixed)<br>`$oldPoints` (mixed) |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/LeaderBoard/Services/LeaderBoardHelper.php:197` | `$xprofile` (XProfile)<br>`$oldPoints` (mixed) |
| Core | `fluent-community/app/Hooks/CLI/Commands.php:128` | `$xProfile` (XProfile)<br>`$oldPoints` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/user_points_updated', function ($xprofile, $oldPoints) {
    // Your code here, with $xprofile and $oldPoints...
}, 10, 2);
```

