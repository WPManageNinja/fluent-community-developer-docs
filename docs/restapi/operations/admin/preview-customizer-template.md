---
title: "Preview Customizer Template"
description: "Renders one email from a template that is not saved yet, for the editor canvas and the preview pane."
outline: false
aside: false
---

Renders one email from a template that is not saved yet, for the editor canvas and the preview pane.

Send `content` and `texts` to render a draft, or leave `content` out to render what is saved. `role` picks the reader wording. The response carries `subject`, `preheader`, `html`, `parts`, `errors` and `notice`. The editor fills its locked blocks from `parts`, and the preview pane shows `html`. When `errors` is not empty the draft is not applied, and the built-in email is rendered in its place.

## Endpoint

- **Method:** `POST`
- **Path:** `/admin/email-customizer/{key}/preview`
- **Edition:** <span class="pro-badge">PRO</span>
- **Controller:** `EmailCustomizerController@preview`
- **Route source:** `fluent-community-pro/app/Modules/EmailCustomizer/Http/email_customizer_api.php:14`

- Requires FluentCommunity Pro with the email customizer module.
- Requires the `AdminPolicy` permission.
- Nothing is saved and nothing is sent.

::: tip Reconstructed sample
This endpoint belongs to a module that is not active on the reference install (or needs a file upload), so the payload below was reconstructed by reading the controller rather than recorded. Field names and types follow the source; values are illustrative.
:::

<OAOperation operationId="previewCustomizerTemplate" specUrl="/openapi/public/admin/preview-customizer-template.json" />
