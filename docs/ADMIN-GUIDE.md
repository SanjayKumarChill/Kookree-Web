# Kookree website admin guide

This guide is for the person who updates the public website. You do not need to write code.

## Sign in

1. Open the website address and add `/admin` at the end. For example: `https://kookree.vercel.app/admin`.
2. Enter the username or email you were given, plus the password. A plain username such as `editor` is enough.
3. You will see the admin home page.

If you forget the password, ask the person who set up the website to send a reset from the login system.

To add a username-style admin, create the user `<name>@admin.kookree.local` in Supabase Auth with the email confirmed, then insert that user into `public.admins`. They can sign in with `<name>` only.

## What each menu item does

- **Home** — a short welcome and a count of blog posts, open jobs, and new enquiries.
- **Blog** — write articles. A draft is hidden from visitors. Publish when the article is ready.
- **Customers** — organisation names, logos, descriptions, and the order they appear on the website.
- **Stories** — public milestones shown on the Customers page.
- **Jobs** — openings shown on the Careers page.
- **Team** — names, roles, photos, and short bios on the Company page.
- **Enquiries** — messages sent from the website contact form. Earlier records stay in the inbox.
- **Settings** — contact email, phone, address, LinkedIn, notification email, and homepage figures.

## Add or edit something

1. Open the section from the menu.
2. Press **Add** to create a new item, or **Edit** to change an existing one.
3. Fill in the form. Each field has a short note explaining what to enter. Use the **English** and **中文** tabs when a form has them. Chinese is optional. If a Chinese field is left empty, the website shows the English text.
4. Use the preview on the right, or below the form, to check how it will look.
5. Press **Save**. A green message means the change was stored.
6. Press **View on site** to open the public page.

The website creates the page address automatically from the title. You do not need to type a web address.

## Pictures

On forms that accept a picture, drop the image onto the box, or click the box and choose a file. Use a clear PNG or JPG. For logos, a file with a plain or transparent background works best.

## Order

On Customers and Team, drag a row to a new position. On a phone or tablet, use **Move up** and **Move down**.

## Blog writing

The blog editor works like a simple word processor. Type the article, then use the buttons for bold, italic, headings, lists, quotes, and links. You do not need special codes.

Choose **Draft** while you are still writing. Choose **Published** when visitors should see the article.

The editor also saves automatically after a short pause. If you try to leave with unsaved changes, the browser will warn you.

## Enquiries

New messages appear under **Enquiries**.

- Press **Reply by email** to answer the visitor.
- Mark the enquiry **contacted** after you have replied.
- Mark it **closed** when no further action is needed.

## Delete something

Press **Delete**, then confirm. Deleted items cannot be restored from this screen, so check the name before you confirm.

## If something does not save

Read the red message on the page. Common causes are a missing title, a lost internet connection, or an expired sign-in. Sign in again and retry. If the problem continues, contact the person who maintains the website.

## What not to change

Do not publish customer details, figures, job openings, articles, or quotations that Kookree has not already made public or been authorised to share. A challenge win is not the same as a completed customer deployment.
