---
title: "Save Customizer Template"
description: "Validates and saves the block markup and the email-wide texts of one email."
outline: false
aside: false
---

Validates and saves the block markup and the email-wide texts of one email.

Send `content` as block markup and `texts` as `slot` → `role` → text. Validation keeps every required part, drops blocks the lock level does not allow, and refuses `##`, which the plugin keeps for signed login links. The response returns the cleaned content and texts, so load what comes back instead of what you sent.

## Endpoint

- **Method:** `POST`
- **Path:** `/admin/email-customizer/{key}`
- **Edition:** <span class="pro-badge">PRO</span>
- **Controller:** `EmailCustomizerController@save`
- **Route source:** `fluent-community-pro/app/Modules/EmailCustomizer/Http/email_customizer_api.php:12`

- Requires FluentCommunity Pro with the email customizer module.
- Requires the `AdminPolicy` permission.
- Gives 422 with every message in `errors`. Nothing is saved then.
- A save clears the cached template, so the next email a member gets uses the new one.

::: tip Reconstructed sample
This endpoint belongs to a module that is not active on the reference install (or needs a file upload), so the payload below was reconstructed by reading the controller rather than recorded. Field names and types follow the source; values are illustrative.
:::

<OAOperation operationId="saveCustomizerTemplate" specUrl="/openapi/public/admin/save-customizer-template.json" />
