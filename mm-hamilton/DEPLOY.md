# Getting mmhamiltonopening.com live

Do this in **Terminal on your Mac** (not in Claude). Takes about three minutes.

## 1. Deploy

```
cd ~/Desktop/mm-hamilton
npx vercel --prod
```

First run it will ask you to log in. It opens a browser, you click confirm, come
back to Terminal. Then it asks a few questions:

- Set up and deploy? **y**
- Which scope? **your account**
- Link to existing project? **n**
- Project name? **mm-hamilton** (or press enter)
- In which directory is your code located? **./** (press enter)
- Want to modify these settings? **n**

It prints a URL ending in `.vercel.app`. That's the site live. Send it to me and
I'll check it on real devices.

## 2. Point the domain at it

```
npx vercel domains add mmhamiltonopening.com
```

Vercel prints the DNS records to add. Since the domain is already on Vercel it
may just attach itself. If it asks for records, paste them to me and I'll tell
you exactly where they go.

Also add `www.mmhamiltonopening.com` the same way, and set it to redirect to the
apex domain in the project's Domains tab.

## 3. Turn on Analytics

Vercel dashboard, your project, Analytics tab, enable. The tracking script is
already in `index.html`. No cookie banner needed.

## 4. Pushing changes after that

I edit the files in this folder directly. When you want the changes live:

```
cd ~/Desktop/mm-hamilton
npx vercel --prod
```

That's it. If you'd rather have it auto-deploy from GitHub, create an empty repo
at github.com/new called `mm-hamilton`, then:

```
git remote add origin https://github.com/ryanmawditt-ship-it/mm-hamilton.git
git branch -M main
git push -u origin main
```

Then in Vercel, Settings, Git, connect the repo. After that every `git push`
deploys on its own.
