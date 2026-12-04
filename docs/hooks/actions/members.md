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
- **When it fires:** Action Scheduler task that recalculates leaderboard points for a batch of members.

::: info Scheduled job
This action is not fired inline. It is registered as a recurring background job
and runs on a schedule, so the source below is where the job is *scheduled*, not
where it fires. Hook it with `add_action()` as usual.
:::

Pro-only, part of the leaderboard module, and note the underscore-only naming — it does not use the `fluent_community/` prefix. The handler walks members in batches, storing its cursor in the `last_leaderboard_synced_user_id` option, and re-queues itself when it runs out of time, so it fires repeatedly for one logical sync. It takes no arguments. Each recalculation that changes a total fires `fluent_community/user_points_updated`.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/LeaderBoard/LeaderBoardModule.php:96` | No parameters |

### Example

```php
add_action('fluent_community_sync_user_points', function () {
}, 10, 0);
```

**Related:** [`fluent_community/user_points_updated`](#fluent-community-user-points-updated) · [`fluent_community_daily_jobs`](/hooks/actions/settings#fluent-community-daily-jobs)

<a id="fluent-community-after-sync-bp-users"></a>

## `fluent_community/after_sync_bp_users`

- **Type:** action
- **Edition:** Core
- **Call sites:** 2
- **When it fires:** Fires after a batch of BuddyPress users has been migrated into FluentCommunity.

Two call sites — the WP-CLI migrator and the admin migration screen — both firing once per batch rather than once per migration, and the controller loops until every user is done, so expect many invocations. The profiles have already been created by `BPMigratorHelper::syncUser()`. Pro uses it to carry BuddyPress follower relationships across.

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

```php
add_action('fluent_community/after_sync_bp_users', function ($users) {
}, 10, 1);
```

<a id="fluent-community-before-unblocking-user"></a>

## `fluent_community/before_unblocking_user`

- **Type:** action
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Fires just before a block is lifted.

The row still exists when callbacks run; the handler deletes it on the next line. Unblocking deletes the row outright rather than restoring it to level 1, so the previous follow relationship is not recovered and no follow action fires afterwards.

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

```php
add_action('fluent_community/before_unblocking_user', function ($follow, $xProfile) {
}, 10, 2);
```

**Related:** [`fluent_community/blocked_user`](#fluent-community-blocked-user)

<a id="fluent-community-before-unfollowing-user"></a>

## `fluent_community/before_unfollowing_user`

- **Type:** action
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 2
- **When it fires:** Fires just before a follow relationship is deleted.

Fired from both the explicit POST /profile/{username}/unfollow endpoint and the toggle-follow endpoint when the toggle resolves to "unfollow". The row still exists when callbacks run — this is the last chance to read it, since the handler calls $follow->delete() on the next line. There is no matching "after" action.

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

```php
add_action('fluent_community/before_unfollowing_user', function ($follow, $xProfile) {
}, 10, 2);
```

**Related:** [`fluent_community/followed_user`](#fluent-community-followed-user)

<a id="fluent-community-blocked-user"></a>

## `fluent_community/blocked_user`

- **Type:** action
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Fires after one member blocks another.

A block is stored as a Follow row with level 0, so this fires both when a brand new row is created and when an existing follow is demoted to a block. This is a member-to-member block, not a moderation action: the endpoint explicitly refuses when the target has community moderator access, and also refuses when the *caller* is a moderator.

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

```php
add_action('fluent_community/blocked_user', function ($follow, $xProfile) {
}, 10, 2);
```

**Related:** [`fluent_community/before_unblocking_user`](#fluent-community-before-unblocking-user)

<a id="fluent-community-followed-user"></a>

## `fluent_community/followed_user`

- **Type:** action
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 2
- **When it fires:** Fires immediately after one member starts following another.

Fired from two call sites — the explicit POST /profile/{username}/follow endpoint and the POST /profile/{userId}/toggle-follow endpoint when the toggle resolves to "follow". The Follow row has already been inserted with its default level of 1, so a callback can read $follow->id. It does not fire when an existing block is lifted, and it never fires for self-follows or for a user who already has any Follow row (including a block, which is a Follow row at level 0).

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$follow` | `\FluentCommunityPro\App\Models\Follow` | The newly created follow row (follower_id, followed_id, level). |
| 2 | `$xProfile` | `\FluentCommunity\App\Models\XProfile` | Profile of the user being followed. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Http/Controllers/FollowController.php:49` | `$follow` (mixed)<br>`$xProfile` (XProfile) |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Http/Controllers/FollowController.php:122` | `$follow` (mixed)<br>`$xProfile` (XProfile) |

### Example

```php
add_action('fluent_community/followed_user', function ($follow, $xProfile) {
}, 10, 2);
```

**Related:** [`fluent_community/before_unfollowing_user`](#fluent-community-before-unfollowing-user) · [`fluent_community/blocked_user`](#fluent-community-blocked-user)

<a id="fluent-community-managed-after-remove"></a>

## `fluent_community/managed/after_remove`

- **Type:** action
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Fires after a user's community manager roles have been deleted.

::: warning Deprecated
This hook is fired through `do_action_deprecated()` as of 2.8.1. Use `fluent_community/manager/after_remove` instead.
:::

The paired action for `manager/before_remove`. The segment is spelled `managed` rather than `manager`, which looks like a typo but is part of the public surface; the role row no longer exists by the time this runs.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$user` | `\FluentCommunity\App\Models\User` | The demoted user. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Http/Controllers/ProAdminController.php:154` | `$user` (User) |

### Example

```php
add_action('fluent_community/managed/after_remove', function ($user) {
}, 10, 1);
```

**Related:** [`fluent_community/manager/before_remove`](#fluent-community-manager-before-remove)

<a id="fluent-community-manager-added"></a>

## `fluent_community/manager/added`

- **Type:** action
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Fires when a user is given community manager roles for the first time.

Fires only on first assignment — updating an existing manager fires fluent_community/manager/updated instead. The roles array has already been normalised: "admin" collapses the list to just ["admin"], and course_creatror is dropped when course_admin is also present.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$user` | `\FluentCommunity\App\Models\User` | The user, with community_role freshly loaded. |
| 2 | `$roles` | `array` | Normalised list of role slugs. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Http/Controllers/ProAdminController.php:129` | `$user` (User)<br>`$roles` (mixed) |

### Example

```php
add_action('fluent_community/manager/added', function ($user, $roles) {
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

```php
add_action('fluent_community/manager/after_remove', function ($user) {
}, 10, 1);
```

<a id="fluent-community-manager-before-remove"></a>

## `fluent_community/manager/before_remove`

- **Type:** action
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Fires just before a user's community manager roles are deleted.

The community_role relation is still readable here, which is the only place to capture which roles are being taken away — the paired after-action runs once the row is gone. Note the after-action is named `managed/after_remove`, not `manager/after_remove`.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$user` | `\FluentCommunity\App\Models\User` | The manager being demoted, with community_role still loaded. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Http/Controllers/ProAdminController.php:149` | `$user` (User) |

### Example

```php
add_action('fluent_community/manager/before_remove', function ($user) {
}, 10, 1);
```

**Related:** [`fluent_community/managed/after_remove`](#fluent-community-managed-after-remove)

<a id="fluent-community-manager-updated"></a>

## `fluent_community/manager/updated`

- **Type:** action
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Fires when an existing community manager's roles change.

Guarded by a value comparison, so re-saving the same set of roles fires nothing. The roles have already been normalised the same way as on add.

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

```php
add_action('fluent_community/manager/updated', function ($user, $roles) {
}, 10, 2);
```

**Related:** [`fluent_community/manager/added`](#fluent-community-manager-added)

<a id="fluent-community-member-content-purged"></a>

## `fluent_community/member/content_purged`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires once after an administrator's content purge of a member has finished.

The member is already blocked, and every row of every requested kind is already deleted, so a listener cannot stop or alter anything — it exists to let a feature clean up what the purge does not know about. Pro uses it to remove that member's course reviews when posts were purged. The types it carries are the merged set for the purge, which may be wider than any single request asked for.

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

```php
add_action('fluent_community/member/content_purged', function ($userId, $types) {
}, 10, 2);
```

**Related:** [`fluent_community/course_review/deleted`](/hooks/actions/courses#fluent-community-course-review-deleted)

<a id="fluent-community-member-update-flag"></a>

## `fluent_community/member/update_flag`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Carries a moderation flag from the admin quick actions to whatever stores it.

Core fires this and stores nothing itself: Pro's moderation module is what writes the flag, and it only listens while content moderation is switched on. On a core-only site, or with that feature off, the request still reports success and the flag is simply never recorded. It fires after the profile has been saved and cannot veto anything.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$user` | `\\FluentCommunity\\App\\Models\\User` | The member being flagged or unflagged. |
| 2 | `$isFlagged` | `bool` | True when the request asked for the flag, already resolved from the exact string `yes`. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/MembersController.php:314` | `$wpUser` (User)<br>`$isFlagged` (mixed) |

### Example

```php
add_action('fluent_community/member/update_flag', function ($user, $isFlagged) {
}, 10, 2);
```

<a id="fluent-community-members-query-ref"></a>

## `fluent_community/members_query_ref`

- **Type:** action
- **Edition:** Core
- **Call sites:** 2
- **When it fires:** Passes the members-directory query by reference before it is paginated.

Fired with `do_action_ref_array()`, so take `&$query` and mutate it — a return value is ignored. It runs after sorting, search and status scoping, and immediately before `paginate()`. The mention-autocomplete branch of the same endpoint returns earlier and never reaches this hook, so anything you add here does not affect who can be @-mentioned.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$members` | `\FluentCommunity\Framework\Database\Orm\Builder` | The XProfile query, passed by reference. |
| 2 | `$requestData` | `array` | The full request parameters. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/MembersController.php:151` | `&$members` (mixed)<br>`$request->all()` (array) |
| Core | `fluent-community/app/Services/Search/Providers/MemberSearchProvider.php:42` | `&$membersQuery` (mixed)<br>`$requestData` (array) |

### Example

```php
add_action('fluent_community/members_query_ref', function ($members, $requestData) {
}, 10, 2);
```

**Related:** [`fluent_community/members_api_response`](/hooks/filters/members#fluent-community-members-api-response) · [`fluent_community/mention_members_api_response`](/hooks/filters/members#fluent-community-mention-members-api-response)

<a id="fluent-community-mention-members-query-ref"></a>

## `fluent_community/mention_members_query_ref`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Adjusts the query behind the member suggestions shown while typing a mention.

The query arrives by reference, just before the ten suggestions are fetched and after every access rule has been applied — the caller must be logged in, must belong to the space, and a member without wider privileges is already narrowed to people they share a space with. Those clauses are the access control for who may be mentioned, so removing them exposes members. Adding a limit here is pointless, because ten is applied immediately afterwards. This is deliberately separate from the general member listing hook, so an existing callback does not start reshaping mention suggestions.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$query` | `\FluentCommunity\Framework\Database\Orm\Builder` | The profile query, by reference. |
| 2 | `$requestData` | `array` | The request payload. |
| 3 | `$space` | `\FluentCommunity\App\Models\BaseSpace&#124;null` | The space the mention is being made in. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/MembersController.php:92` | `&$members` (mixed)<br>`$request->all()` (array)<br>`$space` (Space) |

### Example

```php
add_action('fluent_community/mention_members_query_ref', function ($query, $requestData, $space) {
}, 10, 3);
```

**Related:** [`fluent_community/space_members_query_ref`](#fluent-community-space-members-query-ref)

<a id="fluent-community-profile-deactivated"></a>

## `fluent_community/profile_deactivated`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires when a member deactivates their community profile.

Deactivation blanks `xprofile.status` to an empty string rather than setting a `deactivated` value, and stamps `_fcom_deactivated_at` on the WordPress user; the WordPress account itself is untouched. It requires either the `can_deactive_account` privacy setting or site-admin rights, and the profile is already saved by the time the hook runs. Reactivation fires `fluent_community/reactivate_account`.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$xprofile` | `\FluentCommunity\App\Models\XProfile` | The profile, already saved with an empty status. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/ProfileController.php:188` | `$xprofile` (XProfile) |

### Example

```php
add_action('fluent_community/profile_deactivated', function ($xprofile) {
}, 10, 1);
```

**Related:** [`fluent_community/reactivate_account`](#fluent-community-reactivate-account)

<a id="fluent-community-reactivate-account"></a>

## `fluent_community/reactivate_account`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires when a member reactivates their previously deactivated profile.

Reached through the portal action URL rather than the REST API, and only after a nonce check, a confirmed empty status, and the `can_deactive_account` privacy setting still being enabled — turn that setting off and deactivated members can no longer come back. The profile is already saved as `active`; the `_fcom_deactivated_at` user meta is deleted immediately after the hook, and the request then redirects to the portal home.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$xprofile` | `\FluentCommunity\App\Models\XProfile` | The profile, already saved as active. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/PortalHandler.php:253` | `$xprofile` (XProfile) |

### Example

```php
add_action('fluent_community/reactivate_account', function ($xprofile) {
}, 10, 1);
```

**Related:** [`fluent_community/profile_deactivated`](#fluent-community-profile-deactivated)

<a id="fluent-community-space-members-query-ref"></a>

## `fluent_community/space_members_query_ref`

- **Type:** action
- **Edition:** Core
- **Call sites:** 2
- **When it fires:** Adjusts the query behind a space's member list and its join requests.

One hook name covers two different queries, and only one of them runs in a request: the pending join requests when the viewer may approve members and asked for that status, and the active member list otherwise. Tell them apart by the requested status, or a listener written for one will quietly reshape the other. The active branch sometimes joins the profile table, so qualify column names — an unqualified condition is ambiguous. It fires after the view-members permission check and immediately before pagination, so adding a limit fights the paginator. Shaping the output belongs in the matching response filter; this hook is for the query.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$query` | `\FluentCommunity\Framework\Database\Orm\Builder` | The membership query, by reference. |
| 2 | `$requestData` | `array` | The request payload, including the requested status. |
| 3 | `$space` | `\FluentCommunity\App\Models\Space` | The space being listed. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/SpaceController.php:453` | `&$pendingRequests` (array)<br>`$request->all()` (array)<br>`$space` (Space) |
| Core | `fluent-community/app/Http/Controllers/SpaceController.php:495` | `&$spaceMembers` (mixed)<br>`$request->all()` (array)<br>`$space` (Space) |

### Example

```php
add_action('fluent_community/space_members_query_ref', function ($query, $requestData, $space) {
}, 10, 3);
```

**Related:** [`fluent_community/mention_members_query_ref`](#fluent-community-mention-members-query-ref) · [`fluent_community/space_members_api_response`](/hooks/filters/members#fluent-community-space-members-api-response)

<a id="fluent-community-track-activity"></a>

## `fluent_community/track_activity`

- **Type:** action
- **Edition:** Core
- **Call sites:** 3
- **When it fires:** A no-argument ping that a user did something worth refreshing their last-seen timestamp for.

Fired after a post or comment activity row is written, and on every portal ticker poll. It carries no payload — the handler resolves the current profile itself, and debounces so `last_activity` is written at most once every five minutes. Do not treat it as a content event; use the specific content hooks for that.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/ActivityMonitorHandler.php:81` | No parameters |
| Core | `fluent-community/app/Hooks/Handlers/ActivityMonitorHandler.php:103` | No parameters |
| Core | `fluent-community/app/Http/Controllers/FeedsController.php:1262` | No parameters |

### Example

```php
add_action('fluent_community/track_activity', function () {
}, 10, 0);
```

**Related:** [`fluent_community/feed/created`](/hooks/actions/feeds#fluent-community-feed-created) · [`fluent_community/comment_added`](/hooks/actions/comments#fluent-community-comment-added)

<a id="fluent-community-update-profile-link-providers"></a>

## `fluent_community/update_profile_link_providers`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Delivers the set of social link providers an administrator has enabled.

The free plugin does not persist this itself — the endpoint validates the submitted keys against the known providers, fires the hook and returns a success message, and it is Pro that writes the `enabled_profile_link_keys` option from a callback. Without Pro the setting appears to save but has no effect. The payload is a re-indexed list of provider keys, not a map.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$config` | `array` | The enabled provider keys, filtered against the registered providers. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/AdminController.php:695` | `$config` (mixed) |

### Example

```php
add_action('fluent_community/update_profile_link_providers', function ($config) {
}, 10, 1);
```

**Related:** [`fluent_community/social_link_providers`](/hooks/filters/members#fluent-community-social-link-providers) · [`fluent_community/profile_link_providers_api_response`](/hooks/filters/members#fluent-community-profile-link-providers-api-response)

<a id="fluent-community-user-level-upgraded"></a>

## `fluent_community/user_level_upgraded`

- **Type:** action
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Fires when a member's point total moves them into a higher leaderboard level.

Fires only on a genuine level change, not on every point change: the handler first checks that the new total exceeds the old level's ceiling and then that the level slug actually differs. Because it hangs off fluent_community/user_points_updated it can fire from the hourly point recalculation or the daily sync job, not only from live activity. It is one-directional — there is no downgrade action. Requires the leader_board_module feature to be enabled; FluentCRM automations use it as a trigger.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$xprofile` | `\FluentCommunity\App\Models\XProfile` | The member who levelled up, with the new total_points already saved. |
| 2 | `$newLevel` | `array` | The new level — title, tagline, slug, level, min_points, max_points. |
| 3 | `$oldLevel` | `array` | The previous level, same shape. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/LeaderBoard/LeaderBoardModule.php:111` | `$xprofile` (XProfile)<br>`$newLevel` (mixed)<br>`$oldLevel` (mixed) |

### Example

```php
add_action('fluent_community/user_level_upgraded', function ($xprofile, $newLevel, $oldLevel) {
}, 10, 3);
```

**Related:** [`fluent_community/leaderboard_api_response`](/hooks/filters/members#fluent-community-leaderboard-api-response)

<a id="fluent-community-user-points-updated"></a>

## `fluent_community/user_points_updated`

- **Type:** action
- **Edition:** Core <span class="edition-note">(also fired by Pro)</span>
- **Call sites:** 3
- **When it fires:** Fires after a member's total leaderboard points are recalculated to a different value.

Points are recalculated lazily and cached for an hour per user, so this fires at most once an hour per member under normal traffic, and not at all when the recalculated total matches the stored one. The profile is already saved with the new total; `$oldPoints` is the only way to see the delta. Pro's leaderboard listens here to detect level changes.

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

```php
add_action('fluent_community/user_points_updated', function ($xprofile, $oldPoints) {
}, 10, 2);
```

