---
title: "Get Customizer Template"
description: "Returns one email for the block editor: its parts, lock level, text slots and smart tags, with the saved template or a default built from its parts."
outline: false
aside: false
---

Returns one email for the block editor: its parts, lock level, text slots and smart tags, with the saved template or a default built from its parts.

`email` carries `key`, `title`, `lock`, `parts`, `optional`, `text_slots`, `default_texts`, `tags` and `roles`. `template.content` holds the block markup: the saved template, or a default built from the parts of the email when nothing is saved. `customized` says which of the two you got. `lock` is `strict` (text changes only), `standard` (own blocks around the locked parts) or `open` (parts can also move and hide). `editor_url` opens the block editor on this email.

## Endpoint

- **Method:** `GET`
- **Path:** `/admin/email-customizer/{key}`
- **Edition:** <span class="pro-badge">PRO</span>
- **Controller:** `EmailCustomizerController@show`
- **Route source:** `fluent-community-pro/app/Modules/EmailCustomizer/Http/email_customizer_api.php:11`

- Requires FluentCommunity Pro with the email customizer module.
- Requires the `AdminPolicy` permission.
- Only the emails this version can edit are served. Any other key gives 404.

::: tip Reconstructed sample
This endpoint belongs to a module that is not active on the reference install (or needs a file upload), so the payload below was reconstructed by reading the controller rather than recorded. Field names and types follow the source; values are illustrative.
:::

<OAOperation operationId="getCustomizerTemplate" specUrl="/openapi/public/admin/get-customizer-template.json" />
