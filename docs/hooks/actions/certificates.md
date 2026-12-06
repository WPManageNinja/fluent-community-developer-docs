---
title: "Certificates Actions"
description: "Certificates action hooks for FluentCommunity."
---

# Certificates Actions

9 unique action hooks currently map to this category, across 12 call sites.

## Hook Inventory

| Hook | Edition | Call Sites | First Source |
| --- | --- | --- | --- |
| [`fluent_community/certificate/{action}`](#fluent-community-certificate-action) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Modules/Certificates/Services/CertificateIssuer.php:317` |
| [`fluent_community/certificate/issue_failed`](#fluent-community-certificate-issue-failed) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Modules/Certificates/Services/CertificateIssuer.php:56` |
| [`fluent_community/certificate/issued`](#fluent-community-certificate-issued) | <span class="pro-badge">PRO</span> | 3 | `fluent-community-pro/app/Modules/Certificates/Services/CertificateIssuer.php:165` |
| [`fluent_community/certificate/manual_updated`](#fluent-community-certificate-manual-updated) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Modules/Certificates/Services/ManualCertificates.php:311` |
| [`fluent_community/certificate/reinstated`](#fluent-community-certificate-reinstated) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Modules/Certificates/Services/CertificateIssuer.php:317` |
| [`fluent_community/certificate/reissued`](#fluent-community-certificate-reissued) | <span class="pro-badge">PRO</span> | 2 | `fluent-community-pro/app/Modules/Certificates/Services/CertificateIssuer.php:234` |
| [`fluent_community/certificate/revoked`](#fluent-community-certificate-revoked) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Modules/Certificates/Services/CertificateIssuer.php:317` |
| [`fluent_community/certificate/suspended`](#fluent-community-certificate-suspended) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Modules/Certificates/Services/CertificateIssuer.php:317` |
| [`fluent_community/certificate/user_certificates_deleted`](#fluent-community-certificate-user-certificates-deleted) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Modules/Certificates/CertificatePrivacy.php:48` |

<a id="fluent-community-certificate-action"></a>

## `fluent_community/certificate/{action}`

- **Type:** action
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** The name built at runtime behind the suspended, reinstated and revoked actions.

Pro fires `'fluent_community/certificate/' . $action` from one place, where `$action` is `suspended`, `reinstated` or `revoked`. Hook the concrete names, not this placeholder. The placeholder explains why searching the source for those three hook names finds no `do_action()` call.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$certificate` | `\FluentCommunityPro\App\Modules\Certificates\Models\Certificate` | The certificate whose status changed. |
| 2 | `$byUserId` | `int` | The administrator who changed it. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/Certificates/Services/CertificateIssuer.php:317` | `$certificate` (mixed)<br>`$byUserId` (int) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/certificate/{action}', function ($certificate, $byUserId) {
    // Your code here, with $certificate and $byUserId...
}, 10, 2);
```

**Related:** [`fluent_community/certificate/suspended`](#fluent-community-certificate-suspended) · [`fluent_community/certificate/reinstated`](#fluent-community-certificate-reinstated) · [`fluent_community/certificate/revoked`](#fluent-community-certificate-revoked)

<a id="fluent-community-certificate-issue-failed"></a>

## `fluent_community/certificate/issue_failed`

- **Type:** action
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Fires when an automatic issue on course completion did not produce a certificate.

It is a notification hook only: nothing reads the result and nothing retries. The error code says what happened: no published template, an unknown member, a block from `fluent_community/certificate/can_issue`, or a busy issuing lock. A member who already holds a certificate, or holds a revoked one, is left out on purpose, so a repeat completion stays silent. It fires only for automatic issuing on completion. Backfills, manual issues and direct calls get the error as a return value instead.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$result` | `\WP_Error` | Why the issue failed. |
| 2 | `$course` | `\FluentCommunity\Modules\Course\Model\Course` | The completed course. |
| 3 | `$userId` | `int` | The member it would have been issued to. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/Certificates/Services/CertificateIssuer.php:56` | `$result` (mixed)<br>`$course` (Course)<br>`$userId` (int) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/certificate/issue_failed', function ($result, $course, $userId) {
    // Your code here, with $result, $course and $userId...
}, 10, 3);
```

**Related:** [`fluent_community/certificate/can_issue`](/hooks/filters/certificates#fluent-community-certificate-can-issue)

<a id="fluent-community-certificate-issued"></a>

## `fluent_community/certificate/issued`

- **Type:** action
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 3
- **When it fires:** Fires after a certificate row is written, for a course completion, a manual issue or a backfill.

::: info Resolved name
The source assembles this name at runtime from `fluent_community/certificate/{action}`. This
is the concrete name to hook; the pattern is documented under that placeholder.
:::

By the time it runs, the certificate is saved with its credential ID, serial and frozen merge values. The global issuing lock is already released. No email has been sent yet, and no Open Badge exists, because badges are built on demand. The module's own listeners clear the Open Badge status-list cache and queue the holder's email. The email is queued only when the certificate asked to notify and the site setting allows it. The hook does not fire when the member already holds a certificate for that course, so it is not a reliable course-completed signal.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$certificate` | `\FluentCommunityPro\App\Modules\Certificates\Models\Certificate` | The saved certificate. |
| 2 | `$course` | `\FluentCommunity\Modules\Course\Model\Course&#124;null` | The course, or `null` for a manual certificate issued without one. |
| 3 | `$userId` | `int` | The holder, or 0 for a manual certificate with no account. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/Certificates/Services/CertificateIssuer.php:165` | `$certificate` (mixed)<br>`$course` (Course)<br>`$userId` (int) |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/Certificates/Services/CertificateIssuer.php:317` | `$certificate` (mixed)<br>`$byUserId` (int) |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/Certificates/Services/ManualCertificates.php:176` | `$certificate` (mixed)<br>`$data['course']` (array)<br>`(int) $data['user_id']` (array) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/certificate/issued', function ($certificate, $course, $userId) {
    // Your code here, with $certificate, $course and $userId...
}, 10, 3);
```

**Related:** [`fluent_community/certificate/reissued`](#fluent-community-certificate-reissued) · [`fluent_community/certificate/issued_email`](/hooks/filters/certificates#fluent-community-certificate-issued-email) · [`fluent_community/certificate/can_issue`](/hooks/filters/certificates#fluent-community-certificate-can-issue)

<a id="fluent-community-certificate-manual-updated"></a>

## `fluent_community/certificate/manual_updated`

- **Type:** action
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Fires after an administrator edits a manual certificate.

`$changed` names the areas that actually changed, from `name`, `email`, `account`, `privacy`, `expiry`, `template_version` and `values`. It does not fire when the submitted values match what was stored, so it marks a real change. Course certificates and revoked certificates are refused earlier and never reach it. The credential ID, serial and issue date cannot change here, so the Open Badge status-list cache is not cleared.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$certificate` | `\FluentCommunityPro\App\Modules\Certificates\Models\Certificate` | The updated certificate. |
| 2 | `$changed` | `string[]` | Which areas changed. |
| 3 | `$byUserId` | `int` | The administrator who made the change. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/Certificates/Services/ManualCertificates.php:311` | `$certificate` (mixed)<br>`$changed` (mixed)<br>`(int) $byUserId` (int) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/certificate/manual_updated', function ($certificate, $changed, $byUserId) {
    // Your code here, with $certificate, $changed and $byUserId...
}, 10, 3);
```

**Related:** [`fluent_community/certificate/before_manual_issue`](/hooks/filters/certificates#fluent-community-certificate-before-manual-issue)

<a id="fluent-community-certificate-reinstated"></a>

## `fluent_community/certificate/reinstated`

- **Type:** action
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Fires when a suspended certificate is made valid again.

::: info Resolved name
The source assembles this name at runtime from `fluent_community/certificate/{action}`. This
is the concrete name to hook; the pattern is documented under that placeholder.
:::

Only a suspended certificate reaches this point, so this hook marks the one way back. The stored reason is cleared, and the module's listener drops the Open Badge status-list cache. Revoked certificates never arrive here, because revoking is final.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$certificate` | `\FluentCommunityPro\App\Modules\Certificates\Models\Certificate` | The reinstated certificate. |
| 2 | `$byUserId` | `int` | The administrator who reinstated it. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/Certificates/Services/CertificateIssuer.php:317` | `$certificate` (mixed)<br>`$byUserId` (int) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/certificate/reinstated', function ($certificate, $byUserId) {
    // Your code here, with $certificate and $byUserId...
}, 10, 2);
```

**Related:** [`fluent_community/certificate/suspended`](#fluent-community-certificate-suspended) · [`fluent_community/certificate/{action}`](#fluent-community-certificate-action)

<a id="fluent-community-certificate-reissued"></a>

## `fluent_community/certificate/reissued`

- **Type:** action
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 2
- **When it fires:** Fires after a course certificate is rebuilt onto the current template version.

::: info Resolved name
The source assembles this name at runtime from `fluent_community/certificate/{action}`. This
is the concrete name to hook; the pattern is documented under that placeholder.
:::

By the time it runs, the merge values, template version and reissue stamps are saved, and the cached preview image is cleared. The credential ID, serial, issue date, expiry and status do not change. A listener must not treat this as a new credential. It never fires for a manual certificate or a revoked one; both are refused earlier.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$certificate` | `\FluentCommunityPro\App\Modules\Certificates\Models\Certificate` | The reissued certificate, refreshed from the saved row. |
| 2 | `$byUserId` | `int` | The administrator who reissued it. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/Certificates/Services/CertificateIssuer.php:234` | `$certificate` (mixed)<br>`$byUserId` (int) |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/Certificates/Services/CertificateIssuer.php:317` | `$certificate` (mixed)<br>`$byUserId` (int) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/certificate/reissued', function ($certificate, $byUserId) {
    // Your code here, with $certificate and $byUserId...
}, 10, 2);
```

**Related:** [`fluent_community/certificate/issued`](#fluent-community-certificate-issued)

<a id="fluent-community-certificate-revoked"></a>

## `fluent_community/certificate/revoked`

- **Type:** action
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Fires when a certificate is revoked, which cannot be undone.

::: info Resolved name
The source assembles this name at runtime from `fluent_community/certificate/{action}`. This
is the concrete name to hook; the pattern is documented under that placeholder.
:::

The status and the reason are saved, and the module clears the Open Badge status-list cache. Revoking is final in two ways. No endpoint reinstates the certificate, and the course does not issue that holder a new one even if they complete it again. The public status list shows a revoked certificate the same way as a suspended one. A listener that needs the difference should read the certificate.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$certificate` | `\FluentCommunityPro\App\Modules\Certificates\Models\Certificate` | The revoked certificate. |
| 2 | `$byUserId` | `int` | The administrator who revoked it. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/Certificates/Services/CertificateIssuer.php:317` | `$certificate` (mixed)<br>`$byUserId` (int) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/certificate/revoked', function ($certificate, $byUserId) {
    // Your code here, with $certificate and $byUserId...
}, 10, 2);
```

**Related:** [`fluent_community/certificate/suspended`](#fluent-community-certificate-suspended) · [`fluent_community/certificate/{action}`](#fluent-community-certificate-action)

<a id="fluent-community-certificate-suspended"></a>

## `fluent_community/certificate/suspended`

- **Type:** action
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Fires when a certificate is suspended, which can be undone.

::: info Resolved name
The source assembles this name at runtime from `fluent_community/certificate/{action}`. This
is the concrete name to hook; the pattern is documented under that placeholder.
:::

The status, the reason and who changed it are saved, and the per-certificate lock is released. It fires only on a real change. The precondition is checked again on a fresh copy of the row, so a stale caller gets an error and no action. The module clears the Open Badge status-list cache here. A suspended certificate also stops the course from issuing that holder a new one until it is reinstated.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$certificate` | `\FluentCommunityPro\App\Modules\Certificates\Models\Certificate` | The suspended certificate. |
| 2 | `$byUserId` | `int` | The administrator who suspended it. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/Certificates/Services/CertificateIssuer.php:317` | `$certificate` (mixed)<br>`$byUserId` (int) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/certificate/suspended', function ($certificate, $byUserId) {
    // Your code here, with $certificate and $byUserId...
}, 10, 2);
```

**Related:** [`fluent_community/certificate/reinstated`](#fluent-community-certificate-reinstated) · [`fluent_community/certificate/revoked`](#fluent-community-certificate-revoked) · [`fluent_community/certificate/{action}`](#fluent-community-certificate-action)

<a id="fluent-community-certificate-user-certificates-deleted"></a>

## `fluent_community/certificate/user_certificates_deleted`

- **Type:** action
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Fires after every certificate of a member is deleted, for an account deletion or a privacy erasure.

The rows are gone by the time this runs, so their verification URLs return 404. After an account deletion, the WordPress user no longer exists either. After a privacy erasure, the user still exists. When the module is on, its listener drops every Open Badge status-list cache, because the deleted IDs are no longer known. This is the one certificate hook that still fires when the certificates module is off. A listener must not assume the module's services are registered. It does not fire when the member had no certificates. An erasure that matches an account-less holder by email deletes those certificates on a separate path that does not fire it.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$userId` | `int` | The member whose certificates were deleted. |
| 2 | `$count` | `int` | How many rows were deleted. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/Certificates/CertificatePrivacy.php:48` | `$userId` (int)<br>`$count` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/certificate/user_certificates_deleted', function ($userId, $count) {
    // Your code here, with $userId and $count...
}, 10, 2);
```

**Related:** [`fluent_community/certificate/revoked`](#fluent-community-certificate-revoked)

