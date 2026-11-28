# Handing a site to a departing client

When a client leaves the Foundation Plan, they get their full site files and content. Their domain is already registered in their name, so it stays with them.

## 1. Build the package

From the client's site repo on your computer:

```bash
npm install
npm run handover
```

This creates `handover/<business-name>-site.zip` containing:

- `source/`: the complete site files (code, config, photos, documentation). No passwords or environment values are included.
- `static/`: every page as plain HTML, CSS and images, ready to upload to any web host.
- `READ-ME-FIRST.txt`: the plain-language note below.

The command needs `zip`, which is built into macOS and Linux.

## 2. Send it

1. Email or share the zip with the client (Google Drive or Dropbox link if it is too large for email).
2. Send them the note below.
3. Agree a date to switch off the Vercel project. Leave it running until their new host is live, so the site never goes dark.
4. On that date: remove the client's domain from the Vercel project, then delete the project. Remove the `LEAD_WEBHOOK_URL` value with it.

## 3. Note for the client

You can paste this into an email.

> Here are the complete files for your website.
>
> **Your domain** is registered in your name. You keep it. To move your website, you or your new web person change the domain's DNS records to point at the new host.
>
> **The `static` folder** is your whole website as plain web pages. Any web host can serve it: upload everything inside that folder. One thing to know: the quote form needs a small server to send leads to you. Plain hosting does not have one, so on this copy the form shows your phone number instead. Any web developer can connect it to a form service in a few minutes.
>
> **The `source` folder** is the original code. A developer can put it on Vercel or any host that supports Next.js, and the quote form will work again once it is connected to wherever you want leads to go. The `README.md` inside explains how to run it.
>
> **Your photos** are yours. Any placeholder images we created are listed in `IMAGE_SOURCES.md` and you are free to keep using them.
>
> We will keep your current site running until [DATE] so you have time to move it.
