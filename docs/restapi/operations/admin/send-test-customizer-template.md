---
title: "Send Test Customizer Template"
description: "Sends the email of a draft template to the address of the admin who calls it."
outline: false
aside: false
---

Sends the email of a draft template to the address of the admin who calls it.

The body takes the same `content`, `texts` and `role` as the preview route. The draft is rendered first, and a draft with errors is refused, so the built-in email never goes out in its place.

## Endpoint

- **Method:** `POST`
- **Path:** `/admin/email-customizer/{key}/test`
- **Edition:** <span class="pro-badge">PRO</span>
- **Controller:** `EmailCustomizerController@sendTest`
- **Route source:** `fluent-community-pro/app/Modules/EmailCustomizer/Http/email_customizer_api.php:15`

- Requires FluentCommunity Pro with the email customizer module.
- Requires the `AdminPolicy` permission.
- At most 10 test emails an hour for each user. Over that limit the call gives 429. The same counter also holds the test sends of the core email-template route.
- Gives 422 when the draft has errors, when the email has nothing to build from, or when the mail transport refuses it.

::: tip Reconstructed sample
This endpoint belongs to a module that is not active on the reference install (or needs a file upload), so the payload below was reconstructed by reading the controller rather than recorded. Field names and types follow the source; values are illustrative.
:::

<OAOperation operationId="sendTestCustomizerTemplate" specUrl="/openapi/public/admin/send-test-customizer-template.json" />
