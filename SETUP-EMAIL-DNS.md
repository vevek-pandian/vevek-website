# Set up `vevekpandian.com` email on Fastmail (GoDaddy DNS)

This file is written for Claude (or any desktop agent) that will open browsers and complete the setup. Follow it in order. Do not skip the "Do not do these things" section.

## Goal

Make `hello@vevekpandian.com` send and receive mail through Fastmail, while GoDaddy continues to host DNS.

The website is being built separately and will later be hosted on Cloudflare. Email setup must not break the domain or take over nameservers.

## Facts

| Item | Value |
| --- | --- |
| Domain | `vevekpandian.com` |
| Registrar and DNS host | GoDaddy |
| Mail host | Fastmail |
| Public address used on the website | `hello@vevekpandian.com` |
| Fastmail login | https://app.fastmail.com |
| Fastmail domains screen | https://app.fastmail.com/settings/domains |
| GoDaddy product list | https://account.godaddy.com/products |
| GoDaddy DNS for this domain | https://dcc.godaddy.com/control/dnsmanagement?domainName=vevekpandian.com |

Current public DNS at the time this file was written:

- Apex `A` record points at GoDaddy parking (`198.18.128.2`)
- `www` points at GoDaddy parking (`198.18.128.3`)
- No MX records
- No SPF, DKIM, or DMARC records

Leave the parking `A` records alone during this task. Website DNS will be changed later, after Cloudflare is ready.

## Do not do these things

Stop and ask the human if a screen asks you to do any of the following:

1. **Do not change nameservers.** Do not switch GoDaddy to Fastmail nameservers (`ns1.messagingengine.com`, `ns2.messagingengine.com`). Do not switch to Cloudflare nameservers in this task.
2. **Do not turn on Fastmail website hosting.** Do not add a CNAME from `www` or `@` to `web.fastmail.com`.
3. **Do not delete the existing website `A` records** for `@` or `www`.
4. **Do not buy a domain** in Fastmail. The domain is already owned at GoDaddy.
5. **Do not change GoDaddy forwarding, website builder, or SSL products.**
6. **Do not create extra public addresses** unless the human asks. The required public address is `hello@vevekpandian.com`.
7. **Do not paste passwords, recovery codes, or 2FA codes into chat.** If a login, 2FA, CAPTCHA, or payment screen appears, pause and ask the human to complete that step, then continue.

## Before you start

Ask the human to confirm:

1. They can log in to Fastmail.
2. They can log in to GoDaddy.
3. They want the public mailbox or alias to be exactly `hello@vevekpandian.com`.

If Fastmail or GoDaddy is already logged in, continue. If not, open the login page and wait for the human.

---

## Step 1. Add the domain in Fastmail

1. Open https://app.fastmail.com/settings/domains
2. If `vevekpandian.com` is already listed, open it and skip to Step 1.6.
3. Click **Add or buy domain**.
4. Choose **Use a domain you already own**.
5. Enter `vevekpandian.com` and click **Continue**.
6. When Fastmail asks whether the domain already has a website, choose **Yes**. This is required. It tells Fastmail to give MX-record instructions instead of asking to take over nameservers.
7. Finish the wizard.
8. Create the address `hello@vevekpandian.com`.
   - If Fastmail asks for a user or mailbox, attach `hello@` to the existing Fastmail user.
   - If Fastmail offers an alias, an alias of `hello@vevekpandian.com` that delivers to the existing inbox is acceptable.
9. If Fastmail shows a DNS instructions page, keep that tab open. Prefer the values on Fastmail's own screen if they differ from this file. The expected values are in Step 3.

Success for this step: Fastmail lists `vevekpandian.com` and `hello@vevekpandian.com`. DNS may still show as incomplete. That is expected until GoDaddy is updated.

---

## Step 2. Open DNS in GoDaddy

1. Open https://dcc.godaddy.com/control/dnsmanagement?domainName=vevekpandian.com
2. If that URL does not land on DNS records:
   - Open https://account.godaddy.com/products
   - Find **Domains**
   - Open `vevekpandian.com`
   - Open **DNS** or **Manage DNS**
3. You should see a table of DNS records with **Add New Record**.
4. Take a screenshot of the current records before changing anything.

If GoDaddy shows a parked page, forwarding, or "Coming Soon", leave those website settings unchanged.

---

## Step 3. Add the Fastmail DNS records in GoDaddy

Use **Add New Record** for each row. TTL can stay at the GoDaddy default (usually 1 hour). After each record, save it. If GoDaddy shows **Save All Records**, click that before leaving the page.

### 3.1 MX records (required)

These two MX records must be the **only** MX records on the domain. Delete any other MX records, including leftover GoDaddy, Microsoft, or Google mail records.

| Type | Name | Value | Priority |
| --- | --- | --- | --- |
| MX | `@` | `in1-smtp.messagingengine.com` | `10` |
| MX | `@` | `in2-smtp.messagingengine.com` | `20` |

Notes:

- Name / Host is `@`, not `vevekpandian.com`.
- If GoDaddy appends a trailing dot, that is fine.
- Do not add wildcard MX records.

### 3.2 DKIM CNAME records (required)

Add all three. Mail signing will fail if any one is missing.

| Type | Name | Value |
| --- | --- | --- |
| CNAME | `fm1._domainkey` | `fm1.vevekpandian.com.dkim.fmhosted.com` |
| CNAME | `fm2._domainkey` | `fm2.vevekpandian.com.dkim.fmhosted.com` |
| CNAME | `fm3._domainkey` | `fm3.vevekpandian.com.dkim.fmhosted.com` |

Notes:

- Name is `fm1._domainkey`, not the full hostname.
- Do not put these values in a TXT record.
- Leave any unrelated CNAME records in place.

### 3.3 SPF TXT record (required)

There must be **only one** TXT record that starts with `v=spf1`.

| Type | Name | Value |
| --- | --- | --- |
| TXT | `@` | `v=spf1 include:spf.messagingengine.com ?all` |

If a TXT record starting with `v=spf1` already exists, edit that record instead of adding a second one. If another service must stay on SPF later, combine includes into the single SPF record. For this task, Fastmail should be the only mail sender.

### 3.4 DMARC TXT record (required)

| Type | Name | Value |
| --- | --- | --- |
| TXT | `_dmarc` | `v=DMARC1; p=none;` |

### 3.5 Optional mail-client discovery records

Add these only if GoDaddy lets you create SRV records without a fight. Skip them if the UI is confusing. Mail will still work without them.

| Type | Name | Priority | Weight | Port | Target |
| --- | --- | --- | --- | --- | --- |
| SRV | `_submission._tcp` | `0` | `0` | `0` | `.` |
| SRV | `_submissions._tcp` | `0` | `1` | `465` | `smtp.fastmail.com` |
| SRV | `_imap._tcp` | `0` | `0` | `0` | `.` |
| SRV | `_imaps._tcp` | `0` | `1` | `993` | `imap.fastmail.com` |
| SRV | `_pop3._tcp` | `0` | `0` | `0` | `.` |
| SRV | `_pop3s._tcp` | `10` | `1` | `995` | `pop.fastmail.com` |
| SRV | `_jmap._tcp` | `0` | `1` | `443` | `api.fastmail.com` |
| SRV | `_autodiscover._tcp` | `0` | `1` | `443` | `autodiscover.fastmail.com` |

If GoDaddy wants a full name, use `_imaps._tcp.vevekpandian.com` and the same pattern for the others.

---

## Step 4. Confirm the GoDaddy record list

When finished, the mail-related records should look like this:

- MX `@` -> `in1-smtp.messagingengine.com` priority 10
- MX `@` -> `in2-smtp.messagingengine.com` priority 20
- CNAME `fm1._domainkey` -> `fm1.vevekpandian.com.dkim.fmhosted.com`
- CNAME `fm2._domainkey` -> `fm2.vevekpandian.com.dkim.fmhosted.com`
- CNAME `fm3._domainkey` -> `fm3.vevekpandian.com.dkim.fmhosted.com`
- TXT `@` -> `v=spf1 include:spf.messagingengine.com ?all`
- TXT `_dmarc` -> `v=DMARC1; p=none;`

The original website `A` records for `@` and `www` should still be present.

Take a screenshot of the finished DNS table.

---

## Step 5. Recheck DNS in Fastmail

1. Return to https://app.fastmail.com/settings/domains
2. Open `vevekpandian.com`
3. Click **Recheck DNS**
4. Wait. DNS can take a few minutes, and sometimes up to an hour.
5. Keep clicking **Recheck DNS** until Fastmail reports that MX, SPF, and DKIM are set.

Expected success state: Fastmail shows the domain as active, with MX records set.

If Fastmail still shows missing records after 15 minutes:

1. Re-open the GoDaddy DNS table and compare every value character by character.
2. Confirm there is only one SPF record.
3. Confirm the three DKIM names are `fm1._domainkey`, `fm2._domainkey`, and `fm3._domainkey`.
4. Confirm nameservers were not changed.
5. Wait and recheck again. Do not start changing unrelated records.

---

## Step 6. Send a test message

Ask the human for a personal inbox they can check, or use an address they provide.

1. From Fastmail, send a message **from** `hello@vevekpandian.com` to that inbox.
2. Confirm it arrives and is not in spam.
3. Reply to that message.
4. Confirm the reply arrives in Fastmail at `hello@vevekpandian.com`.

If sending works but receiving fails, MX records are wrong or still propagating.
If receiving works but sending lands in spam, SPF or DKIM is missing.

---

## Step 7. What to report back

Reply with:

1. Whether `hello@vevekpandian.com` exists in Fastmail
2. Whether Fastmail **Recheck DNS** passed
3. The final MX, SPF, DKIM, and DMARC values as shown in GoDaddy
4. Whether the send test and receive test both succeeded
5. Screenshots of the Fastmail domain status and the GoDaddy DNS table
6. Anything you were blocked on (login, 2FA, missing button, unexpected record)

---

## Later, and not part of this task: website DNS

Do **not** do this now.

The website will deploy to Cloudflare Workers. After that deploy exists, website DNS will be pointed at Cloudflare. That later change must keep the Fastmail MX, SPF, DKIM, and DMARC records. Email and the website can share the same domain only if those mail records are preserved.
