<div align="center">

<img src="https://get-alfred.ai/alfred-logo.svg" alt="alfred_" width="76" height="76" />

# alfred\_ for Claude

**Your inbox, calendar and to-dos — inside Claude.**

Search across every mailbox, draft the reply, tidy the inbox, book the time.
As you, in one place.

<a href="https://get-alfred.ai"><img alt="Website" src="https://img.shields.io/badge/get--alfred.ai-111?style=flat-square&logo=safari&logoColor=white" /></a>
<a href="https://get-alfred.ai/mcp/claude"><img alt="Setup guide" src="https://img.shields.io/badge/Setup_guide-2563eb?style=flat-square" /></a>
<a href="https://get-alfred.ai/security"><img alt="Security" src="https://img.shields.io/badge/Security-16a34a?style=flat-square" /></a>
<a href="LICENSE"><img alt="MIT" src="https://img.shields.io/badge/License-MIT-6b7280?style=flat-square" /></a>

<sub>
<img src="https://get-alfred.ai/gmail-favicon.png" width="14" height="14" align="absmiddle" />&nbsp;Gmail&nbsp;&nbsp;·&nbsp;&nbsp;
<img src="https://get-alfred.ai/outlook-favicon.png" width="14" height="14" align="absmiddle" />&nbsp;Outlook&nbsp;&nbsp;·&nbsp;&nbsp;
Microsoft 365&nbsp;&nbsp;·&nbsp;&nbsp;
<img src="https://get-alfred.ai/google-calendar-favicon.png" width="14" height="14" align="absmiddle" />&nbsp;Google Calendar
</sub>

</div>

---

## Connect alfred_

**Claude and Claude Desktop** — Open the [alfred_ connector](https://claude.ai/directory/connectors/alfred), select **Connect**, and sign in at [get-alfred.ai](https://get-alfred.ai). Choose which permissions to grant.

**Claude Code** — Add the hosted MCP server directly from your terminal.

```bash
claude mcp add --transport http alfred https://get-alfred.ai/api/mcp
```

Open Claude Code in the same project, run `/mcp`, choose **alfred**, and select **Authenticate** if prompted. This connects the hosted tools without installing a plugin bundle.

If you followed an earlier marketplace command, check the plugin source in `/plugin`. A similarly named community plugin belongs to a different publisher. Disable it if you installed it by mistake.

Ask **“Which accounts can you see through alfred_?”** If the account you need is missing, ask Claude for an alfred_ setup link and connect the mailbox. See [current plans](https://get-alfred.ai/pricing) for subscription details.

## Try it

- “What needs a reply across my inboxes today? Check Sent first.”
- “Find the signed lease in my work or personal email and summarize the renewal terms.”
- “When can I meet Jordan on Thursday? Check my calendars and draft a reply from the address Jordan emailed.”

## Tools and permissions

Available tools depend on the accounts and permissions you connect.

| Ask Claude to | Tools |
| --- | --- |
| Search connected inboxes and open the original messages | `search_work`, `list_inbox`, `get_thread`, `get_email_body`, `list_folders` |
| Find a contact, read an attachment or locate a cloud file | `lookup_contact`, `read_attachment`, `cloud_files` |
| Check calendars and availability | `get_schedule`, `search_events`, `list_calendars`, `find_free_time` |
| Find to-dos or check account connections | `list_todos`, `search_todos`, `list_accounts`, `get_status` |
| Prepare a draft or send a message | `create_draft`, `update_draft`, `send_email`, `reply_to_email`, `forward_email` |
| Organize email or update to-dos | `organize_email`, `bulk_organize_emails`, `create_todo`, `update_todo`, `bulk_update_todos` |
| Schedule, reschedule or cancel an event | `create_event`, `update_event`, `delete_event` |

## What needs your approval

- **Email** — Drafts stay unsent. New messages and replies require a preview and your confirmation. You can grant standing permission for specific actions such as forwarding to an approved recipient.
- **Calendar** — You can delete a personal event or cancel a meeting you organize after reviewing and confirming the exact change. To decline someone else's invitation, ask to update your RSVP.
- **Inbox** — You can archive or move messages. The connector does not permanently delete email.
- **Access** — Ask what alfred_ can do without asking first. Review standing permissions under **Settings → Privacy & Security** in alfred_.

---

<div align="center">
<sub>

Built by [alfred\_](https://get-alfred.ai) ·
[Setup guide](https://get-alfred.ai/mcp/claude) ·
[Security](https://get-alfred.ai/security) ·
[Privacy](https://get-alfred.ai/privacy)

</sub>
</div>
