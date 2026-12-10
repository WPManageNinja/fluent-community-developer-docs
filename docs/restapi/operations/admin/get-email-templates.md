---
title: "Get Email Templates"
description: "Lists the built-in emails of Settings → Email Templates, with the group, the reader roles and the preview and edit state of each one."
outline: false
aside: false
---

Lists the built-in emails of Settings → Email Templates, with the group, the reader roles and the preview and edit state of each one.

Every entry carries `key`, `title`, `group`, `roles`, `previewable`, `editable`, `customized` and `needs_attention`. `group` is one of `activity`, `courses`, `account` or `other`, and the response returns the label of each of the four groups. `previewable` says the email can build a preview for the admin. Core sets `editable`, `customized` and `needs_attention` to `false`: Pro's email customizer sets them on the `fluent_community/emails/admin_list` filter. `needs_attention` marks an email whose saved template no longer validates, so members get the built-in email until an admin fixes it.

## Endpoint

- **Method:** `GET`
- **Path:** `/admin/email-templates`
- **Edition:** Core
- **Controller:** `AdminController@getEmailTemplates`
- **Route source:** `fluent-community/app/Http/Routes/api.php:113`
- **Controller source:** `fluent-community/app/Http/Controllers/AdminController.php`

- Requires the `AdminPolicy` permission.
- An add-on adds its own email to this list with `fluent_community/emails/registry`, and changes the list itself with `fluent_community/emails/admin_list`.

::: tip Reconstructed sample
This endpoint belongs to a module that is not active on the reference install (or needs a file upload), so the payload below was reconstructed by reading the controller rather than recorded. Field names and types follow the source; values are illustrative.
:::

<OAOperation operationId="getEmailTemplates" specUrl="/openapi/public/admin/get-email-templates.json" />
