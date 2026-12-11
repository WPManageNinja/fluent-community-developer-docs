---
title: "Certificates Filters"
description: "Certificates filter hooks for FluentCommunity."
---

# Certificates Filters

9 unique filter hooks currently map to this category, across 9 call sites.

## Hook Inventory

| Hook | Edition | Call Sites | First Source |
| --- | --- | --- | --- |
| [`fluent_community/certificate/before_manual_issue`](#fluent-community-certificate-before-manual-issue) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Modules/Certificates/Services/ManualCertificates.php:110` |
| [`fluent_community/certificate/can_issue`](#fluent-community-certificate-can-issue) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Modules/Certificates/Services/CertificateIssuer.php:87` |
| [`fluent_community/certificate/can_see_profile_certificates`](#fluent-community-certificate-can-see-profile-certificates) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Modules/Certificates/Services/CertificateOptions.php:88` |
| [`fluent_community/certificate/issued_email`](#fluent-community-certificate-issued-email) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Modules/Certificates/Services/CertificateMailer.php:97` |
| [`fluent_community/certificate/linkedin_params`](#fluent-community-certificate-linkedin-params) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Modules/Certificates/Services/CertificatePresenter.php:193` |
| [`fluent_community/certificate/max_image_bytes`](#fluent-community-certificate-max-image-bytes) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Modules/Certificates/Http/Controllers/CertificateTemplateController.php:206` |
| [`fluent_community/certificate/merge_values`](#fluent-community-certificate-merge-values) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Modules/Certificates/Services/MergeValues.php:68` |
| [`fluent_community/certificate/open_badge_credential`](#fluent-community-certificate-open-badge-credential) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Modules/Certificates/Services/OpenBadgeCredential.php:83` |
| [`fluent_community/certificate/open_badges_enabled`](#fluent-community-certificate-open-badges-enabled) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Modules/Certificates/Services/OpenBadgeCredential.php:44` |

<a id="fluent-community-certificate-before-manual-issue"></a>

## `fluent_community/certificate/before_manual_issue`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Filters one row of a manual issue before any account is created or anything is written.

Return a `WP_Error` to reject the row. The rest of the batch continues, and the error becomes that row's result. The code reads the array's keys directly afterwards, without merging defaults, so a dropped key causes an error. Values returned here are not sanitized again before they are stored, so a filter can write any merge tag onto the certificate. It fires once per row, up to 25 times in one request, and only for manual issuing. The course rules (`can_issue`, one certificate per course) do not apply.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$data` | `array` | `name`, `email`, `user_id`, `template`, `course`, `values`, `privacy`, `issued_at`, `expires_at` and `notify`. `user_id` is 0 when the account is still to be created. |
| 2 | `$input` | `array` | The raw request row merged with the per-request options. |

**Return:** `array`: the row to issue, or a `WP_Error` to reject this row only.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/Certificates/Services/ManualCertificates.php:110` | `$data` (mixed)<br>`$input` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/certificate/before_manual_issue', function ($data, $input) {
    // Change $data here, using the other arguments if needed...
    return $data;
}, 10, 2);
```

**Related:** [`fluent_community/certificate/manual_updated`](/hooks/actions/certificates#fluent-community-certificate-manual-updated) · [`fluent_community/certificate/can_issue`](#fluent-community-certificate-can-issue)

<a id="fluent-community-certificate-can-issue"></a>

## `fluent_community/certificate/can_issue`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Decides whether a course certificate may be issued to a member.

Return anything falsy to block it. The result is tested for truth, not cast, so `0`, `''` and `null` all block. It runs after the template and member checks, but before the issuing lock and the check for an existing certificate. So it fires on every completion of a certificate-enabled course, including ones where a certificate already exists or was revoked. Core also fires course completion again when a lesson published later is finished. Blocking here does not withdraw a certificate already issued, and it has no effect on manual certificates. Backfills use the same path, so it applies to them too.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$canIssue` | `bool` | Whether to issue. `true` by default. |
| 2 | `$course` | `\FluentCommunity\Modules\Course\Model\Course` | The completed course. |
| 3 | `$userId` | `int` | The member who completed it. |
| 4 | `$args` | `array` | `source` (`auto`, `backfill` or a caller's own value), and the issuing dates when given. |

**Return:** `bool`: falsy blocks the issue, and the caller receives an error.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/Certificates/Services/CertificateIssuer.php:87` | `true` (bool)<br>`$course` (Course)<br>`$userId` (int)<br>`$args` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/certificate/can_issue', function ($canIssue, $course, $userId, $args) {
    // Change $canIssue here, using the other arguments if needed...
    return $canIssue;
}, 10, 4);
```

**Related:** [`fluent_community/certificate/issue_failed`](/hooks/actions/certificates#fluent-community-certificate-issue-failed) · [`fluent_community/certificate/issued`](/hooks/actions/certificates#fluent-community-certificate-issued)

<a id="fluent-community-certificate-can-see-profile-certificates"></a>

## `fluent_community/certificate/can_see_profile_certificates`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Decides whether one member may see another member's certificates on their profile.

The default follows the site's profile visibility setting for certificates, which defaults to owner only. The result is cast to bool. It is not called when the viewer is the owner, so it cannot hide a member's own tab. It is one gate among several. Core profile visibility, the profile's status and a query for issued, public certificates still apply. So returning `true` never shows a private, suspended or revoked certificate. An expired certificate keeps the status `issued`, so other viewers can still see it.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$allowed` | `bool` | Whether the viewer may see them, from the site setting. |
| 2 | `$ownerId` | `int` | The profile's owner. |
| 3 | `$currentUserId` | `int` | The viewer, or 0 for a guest. |

**Return:** `bool`: cast from whatever you return.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/Certificates/Services/CertificateOptions.php:88` | `$allowed` (mixed)<br>`(int) $ownerId` (int)<br>`$currentUserId` (int) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/certificate/can_see_profile_certificates', function ($allowed, $ownerId, $currentUserId) {
    // Change $allowed here, using the other arguments if needed...
    return $allowed;
}, 10, 3);
```

**Related:** [`fluent_community/certificate/linkedin_params`](#fluent-community-certificate-linkedin-params)

<a id="fluent-community-certificate-issued-email"></a>

## `fluent_community/certificate/issued_email`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Filters the subject and body of the certificate notification email.

Return an array with a `subject` and a `body`. If either one is empty, the email is not sent. The body is used as complete HTML and is not wrapped or escaped afterwards. The filter runs inside a background job, not in the request that issued the certificate. So a filter must not depend on the current user, a nonce or the request payload. The job reads the certificate again and stops if it is no longer in force. The recipient is chosen before the filter and cannot be changed through it. The whole path is skipped when the certificate was issued without notification, or when the site setting turns the email off. Backfills, imports and manual issues with notification off are issued without notification.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$email` | `array` | `subject` and `body`. |
| 2 | `$certificate` | `\FluentCommunityPro\App\Modules\Certificates\Models\Certificate` | The certificate being announced. |
| 3 | `$user` | `\FluentCommunity\App\Models\User&#124;null` | The holder, or `null` for a manual certificate with no account. |

**Return:** `array`: an empty subject or body cancels the email.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/Certificates/Services/CertificateMailer.php:97` | `[ 'subject' => $rendered['subject'], 'body' => $rendered['html'], ]` (array)<br>`$certificate` (mixed)<br>`$user` (User) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/certificate/issued_email', function ($email, $certificate, $user) {
    // Change $email here, using the other arguments if needed...
    return $email;
}, 10, 3);
```

**Related:** [`fluent_community/certificate/issued`](/hooks/actions/certificates#fluent-community-certificate-issued)

<a id="fluent-community-certificate-linkedin-params"></a>

## `fluent_community/certificate/linkedin_params`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Filters the query parameters of the Add to LinkedIn link.

Every value is URL-encoded after the filter. Encoding a value yourself encodes it twice, and a nested array breaks the encoding. The documented use is replacing the organization name with an organization ID. LinkedIn accepts one or the other, never both. The link is built in three places: the owner's profile certificate cards, the certificate email and the verification page. On the verification page it is built only for the holder, and only for a valid certificate that is not private.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$params` | `array` | The LinkedIn parameters, including the certificate name, issuer, dates, URL and ID. |
| 2 | `$certificate` | `\FluentCommunityPro\App\Modules\Certificates\Models\Certificate` | The certificate the link is for. |

**Return:** `array`: the parameters, each URL-encoded afterwards.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/Certificates/Services/CertificatePresenter.php:193` | `$params` (mixed)<br>`$certificate` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/certificate/linkedin_params', function ($params, $certificate) {
    // Change $params here, using the other arguments if needed...
    return $params;
}, 10, 2);
```

**Related:** [`fluent_community/certificate/can_see_profile_certificates`](#fluent-community-certificate-can-see-profile-certificates)

<a id="fluent-community-certificate-max-image-bytes"></a>

## `fluent_community/certificate/max_image_bytes`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Filters the size limit for a template image upload.

It defaults to 5 MB and is cast to int. Raising it does not raise the upload limits of PHP or WordPress. Those apply first, and a file over them gets the error that no upload file was received. The accepted types are JPG, PNG and WebP. SVG is excluded on purpose, and the type list cannot be filtered.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$maxBytes` | `int` | Largest upload size in bytes. 5 MB by default. |

**Return:** `int`: the limit in bytes.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/Certificates/Http/Controllers/CertificateTemplateController.php:206` | `5 * MB_IN_BYTES` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/certificate/max_image_bytes', function ($maxBytes) {
    // Change $maxBytes here...
    return $maxBytes;
}, 10, 1);
```

<a id="fluent-community-certificate-merge-values"></a>

## `fluent_community/certificate/merge_values`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Filters the values printed on a course certificate, at the moment they are frozen.

It covers the student, course, certificate and site tags. The return value is cast to an array and every value to a string, so a nested array causes an array-to-string conversion. The values are a snapshot. A later change to a member's name or a course title reaches an existing certificate only through a deliberate reissue. On reissue, the original completion date is put back after the filter, so changing that tag there has no effect. On a new issue, the filter runs while the global issuing lock is held. A slow filter therefore delays certificate issuing across the whole site. It does not run for manual certificates, which build their values from the admin's form. A custom tag added here is missing from every manual certificate.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$values` | `array` | Merge tag => printed string. |
| 2 | `$course` | `\FluentCommunity\Modules\Course\Model\Course` | The course being certified. |
| 3 | `$userId` | `int` | The holder. |
| 4 | `$context` | `array` | The issue and expiry dates, the completion date, the credential ID and the serial. |

**Return:** `array`: converted to an array of strings.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/Certificates/Services/MergeValues.php:68` | `$values` (mixed)<br>`$course` (Course)<br>`$userId` (int)<br>`$context` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/certificate/merge_values', function ($values, $course, $userId, $context) {
    // Change $values here, using the other arguments if needed...
    return $values;
}, 10, 4);
```

**Related:** [`fluent_community/certificate/issued`](/hooks/actions/certificates#fluent-community-certificate-issued)

<a id="fluent-community-certificate-open-badge-credential"></a>

## `fluent_community/certificate/open_badge_credential`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Filters the Open Badges 3.0 credential for a certificate, just before it is signed.

The JWT claims are built from the filtered document afterwards. Changing the credential's ID therefore changes the token ID. The validity dates must stay strings that a date parser understands. Removing or renaming the issuer, the ID, the subject ID or the start date causes PHP errors instead of a clean failure. It runs once per download and nothing is stored, so there is no cache to clear. It does not affect the issuer profile or the status list, which are separate documents.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$credential` | `array` | The unsigned credential document. |
| 2 | `$certificate` | `\FluentCommunityPro\App\Modules\Certificates\Models\Certificate` | The certificate it describes. |

**Return:** `array`: the document that gets signed.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/Certificates/Services/OpenBadgeCredential.php:83` | `$credential` (mixed)<br>`$certificate` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/certificate/open_badge_credential', function ($credential, $certificate) {
    // Change $credential here, using the other arguments if needed...
    return $credential;
}, 10, 2);
```

**Related:** [`fluent_community/certificate/open_badges_enabled`](#fluent-community-certificate-open-badges-enabled)

<a id="fluent-community-certificate-open-badges-enabled"></a>

## `fluent_community/certificate/open_badges_enabled`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Switches Open Badge downloads off for the site.

Returning false hides the download button and makes the badge endpoints answer 422. The issuer, public key and status list keep working, so badges downloaded earlier still verify. The filter runs only when the server can sign at all. Without the required OpenSSL functions it is never called, so returning true cannot turn badges on. The result is used as a bool. It can run several times in one page, once per certificate card.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$enabled` | `bool` | Whether badge downloads are offered. `true` by default. |

**Return:** `bool`: false turns the downloads off.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/Certificates/Services/OpenBadgeCredential.php:44` | `true` (bool) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/certificate/open_badges_enabled', function ($enabled) {
    // Change $enabled here...
    return $enabled;
}, 10, 1);
```

**Related:** [`fluent_community/certificate/open_badge_credential`](#fluent-community-certificate-open-badge-credential)

