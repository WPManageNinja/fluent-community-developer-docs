---
title: "Reset Customizer Template"
description: "Deletes the saved template of one email, so members get the built-in email again."
outline: false
aside: false
---

Deletes the saved template of one email, so members get the built-in email again.

The response returns the default content for the editor to load next, which is built from the parts of the email.

## Endpoint

- **Method:** `POST`
- **Path:** `/admin/email-customizer/{key}/default`
- **Edition:** <span class="pro-badge">PRO</span>
- **Controller:** `EmailCustomizerController@reset`
- **Route source:** `fluent-community-pro/app/Modules/EmailCustomizer/Http/email_customizer_api.php:13`

- Requires FluentCommunity Pro with the email customizer module.
- Requires the `AdminPolicy` permission.
- Destructive: the saved template is deleted and cannot be recovered.

::: tip Reconstructed sample
This endpoint belongs to a module that is not active on the reference install (or needs a file upload), so the payload below was reconstructed by reading the controller rather than recorded. Field names and types follow the source; values are illustrative.
:::

<OAOperation operationId="resetCustomizerTemplate" specUrl="/openapi/public/admin/reset-customizer-template.json" />
