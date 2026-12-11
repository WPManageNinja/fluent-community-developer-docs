---
title: "Post Send Test Email Template"
description: "Sends one built-in email, built with the unsaved design settings, to the address of the admin who calls it."
outline: false
aside: false
---

Sends one built-in email, built with the unsaved design settings, to the address of the admin who calls it.

The body takes the same `design` and `role` fields as the preview route. The email always goes to the address of the caller. You cannot give a recipient.

## Endpoint

- **Method:** `POST`
- **Path:** `/admin/email-templates/{emailKey}/test`
- **Edition:** Core
- **Controller:** `AdminController@sendTestEmailTemplate`
- **Route source:** `fluent-community/app/Http/Routes/api.php:117`
- **Controller source:** `fluent-community/app/Http/Controllers/AdminController.php`

- Requires the `AdminPolicy` permission.
- At most 10 test emails an hour for each user. Over that limit the call gives 429.
- Gives 422 when the email has nothing to build from, or when the mail transport of the site refuses it.

::: tip Reconstructed sample
This endpoint belongs to a module that is not active on the reference install (or needs a file upload), so the payload below was reconstructed by reading the controller rather than recorded. Field names and types follow the source; values are illustrative.
:::

<OAOperation operationId="postSendTestEmailTemplate" specUrl="/openapi/public/admin/post-send-test-email-template.json" />
