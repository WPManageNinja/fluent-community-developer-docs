---
title: Incoming Webhooks
description: Create or find a WordPress user from an outside app's POST request, and add or remove them from spaces and courses in FluentCommunity Pro.
outline: [2, 3]
---

# Incoming Webhooks <span class="pro-badge">PRO</span>

## Introduction

An incoming webhook is a secret URL that an outside app can send a POST request to. Each request names a person by email. FluentCommunity finds the WordPress user with that email, or creates one, and then adds them to or removes them from the spaces and courses the webhook lists.

For example, you sell a membership on another platform. When someone buys it, the platform (or Zapier, Make, n8n and so on) posts the buyer's email to a webhook named "New Member". The webhook adds them to the "Members Lounge" space and enrolls them in the "Onboarding 101" course. A second webhook for refunds removes them again.

You create webhooks in the portal admin, under **Settings > Incoming Webhook**. The outside app only needs the URL and the field names on this page. You do not write PHP.

## Creating a Webhook

In **Settings > Incoming Webhook**, add a webhook and set:

- **Title**: a name for your own reference. It is required.
- **Add to Spaces** and **Remove from Spaces**.
- **Add to Courses** and **Remove from Courses**. These show only when the course module is on.
- **Send default WordPress welcome email for new users**: on by default.

After you save, the form shows the webhook URL. It looks like this:

```text
https://example.com/portal/?fcom_action=incoming_webhook&webhook=3f9c...e21a
```

The `webhook` value is a random 64-character key. If you rename the portal's action query key with `FLUENT_COMMUNITY_ACTION_KEY` or the [`fluent_community/action_query_key`](/hooks/filters/miscellaneous#fluent-community-action-query-key) filter, new URLs use that key. URLs with `fcom_action` keep working.

::: warning The URL is the password
Anyone who has the URL can create users and add them to the webhook's spaces and courses. Keep it out of front-end code and public repositories. To revoke a leaked URL, delete the webhook and create a new one.
:::

A user can manage webhooks when they are a community admin and also have the WordPress `create_users` capability. The [`fluent_community/webhooks/can_manage`](/hooks/filters/admin#fluent-community-webhooks-can-manage) filter changes the second check. The same rule guards the REST routes: [List Webhooks](/restapi/operations/admin/list-webhooks), [Save Webhook](/restapi/operations/admin/save-webhook) and [Delete Webhook](/restapi/operations/admin/delete-webhook).

## Sending a Request

Send a POST request with form fields, either `application/x-www-form-urlencoded` or `multipart/form-data`. Only `email` is required:

| Field | Used for |
| --- | --- |
| `email` | Finding or creating the user. Must be a valid email address. |
| `first_name` | A new user's first name. |
| `last_name` | A new user's last name. |
| `user_login` | A new user's username, if it is free. Otherwise FluentCommunity makes one from the email and name. |
| `user_password` | A new user's password. If you leave it out, FluentCommunity generates one. |

For example, with cURL:

```bash
curl --request POST \
  --url 'https://example.com/portal/?fcom_action=incoming_webhook&webhook=YOUR_WEBHOOK_KEY' \
  --data-urlencode 'email=jane@example.com' \
  --data-urlencode 'first_name=Jane' \
  --data-urlencode 'last_name=Doe'
```

A JSON body does not work. FluentCommunity reads PHP's `$_POST`, which is empty for JSON. The webhook then does nothing, and the reply is the portal's HTML page instead of JSON.

## What the Webhook Does

For each request, FluentCommunity runs these steps in order:

1. It looks up the WordPress user by `email`.
2. If there is none, it creates one with the site's default role (**Settings > General > New User Default Role** in WordPress). With the welcome email option on, WordPress sends the new user its standard "set your password" email.
3. It creates the user's community profile if it is missing.
4. If the course module is on, it enrolls the user in the "add" courses, then removes them from the "remove" courses.
5. It adds the user to the "add" spaces as a member, then removes them from the "remove" spaces.
6. It adds one to the webhook's run count.

For an existing user, the name, username and password fields are ignored. FluentCommunity does not change the user's account.

Joins and enrollments made here count as made by an admin (`by_admin`). They fire the same hooks as an admin adding the member, such as [`fluent_community/space/joined`](/hooks/actions/spaces#fluent-community-space-joined) and [`fluent_community/course/enrolled`](/hooks/actions/courses#fluent-community-course-enrolled). A user who is already an active member is not added again, and those hooks do not fire for them.

## Responses

A successful request returns HTTP `200`:

```json
{
  "status": "success",
  "message": "Webhook has been successfully executed",
  "execution_timestamp": 1765000000,
  "user_id": 42
}
```

Errors return JSON with `"status": "error"` and a `message`:

| HTTP status | Message | Cause |
| --- | --- | --- |
| `404` | Webhook not found | The `webhook` key matches no webhook. |
| `423` | Email is required | `email` is missing or not a valid email address. |
| `423` | WordPress's error message | WordPress could not create the user. |
| `429` | Too many requests. | More than 20 requests from one IP address in 5 minutes. |

The rate limit counts every request from an IP address that reaches the webhook, successful ones too. A service that sends many sign-ups from one IP address must space them out or retry after a `429`.

## Debugging

To test a webhook:

1. Send the cURL request above with a new email address.
2. Check that the reply has `"status": "success"` and a `user_id`.
3. Open that member in the portal. They should be in the webhook's spaces and courses.
4. Reload **Settings > Incoming Webhook**. The webhook's run count in the list should have gone up by one.

If the reply is an HTML page, the request was not a form POST, or its body was empty.
