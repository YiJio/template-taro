# PROJECT NAME
(more shield badges here for completion of projects for the most part)

PREVIEW: (Mini Program QR code)

## Overview

## Pick Up Where You Left Off

```bash
npm install
npm run dev:weapp     # keep this running, then open the folder in WeChat DevTools
```

* **Status:**
* **Next steps:**
* **Known problems:**
* **AppID, AppSecret and logins live in:** (password manager)

---

# Start Here (first time with WeChat and Taro)

**What these are:** a *Mini Program* is an app that runs inside WeChat. *Taro* lets you write it with React and TypeScript, then converts it into the files WeChat understands.

## 1. Install (once)

1. [Node.js](https://nodejs.org) (18 or newer).
2. **WeChat DevTools** (微信开发者工具): [download page](https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html). Pick the *Stable* Windows 64-bit installer. You log in by scanning a QR code with WeChat on your phone.
3. VS Code, where you write the code. DevTools is only for previewing and uploading.

## 2. Get an AppID

| Option | Good for | How |
| ------ | -------- | --- |
| Tourist mode (default) | First look | Nothing to do. Some features, including real login, do not work |
| Test account (测试号) | Learning, including `wx.login` | [Apply by scanning a QR code](https://mp.weixin.qq.com/wxamp/sandbox?doc=1) |
| Registered Mini Program | Releasing | Register at [mp.weixin.qq.com](https://mp.weixin.qq.com), then find the AppID under 开发 > 开发设置 |

Put your AppID in `project.config.json` (`appid`).

## 3. Run it

```bash
npm install
npm run dev:weapp
```

In WeChat DevTools: **Import project**, choose **this folder** (not `dist`), and enter your AppID. The simulator shows the app and reloads when you save. To try it on your phone, click **预览 (Preview)** and scan the code.

No DevTools yet? `npm run dev:h5` runs most of it in a normal browser at the address it prints. WeChat login is hidden there.

## 4. Learn by changing things

Try these in order:

1. Change the greeting in `src/pages/index/index.tsx`.
2. Change `--color-brand` in `src/app.scss`.
3. Show each item's description under its title in `src/pages/items/index.tsx`.
4. Add a `done` checkbox to items: update `types/`, `services/mock/`, then the page.
5. Add a new page: create `src/pages/about/index.tsx` and `index.config.ts`, add it to `pages` in `app.config.ts`, then `Taro.navigateTo` it.

## Taro vs. React for the web

| Web | Taro |
| --- | ---- |
| `<div>`, `<span>`, `<p>` | `<View>`, `<Text>` from `@tarojs/components` |
| `onChange`, `e.target.value` | `onInput`, `e.detail.value` |
| React Router | Pages listed in `app.config.ts`; `Taro.navigateTo`, `switchTab`, `navigateBack` |
| `fetch` | `Taro.request` (does not throw on 4xx) |
| `localStorage` | `Taro.setStorageSync` |
| `alert`, `confirm` | `Taro.showToast`, `Taro.showModal` |
| `useEffect` on page view | `useDidShow` |
| `px` | Write for a 750px wide screen; Taro converts to `rpx` |

Docs: [Taro](https://docs.taro.zone/docs/) and [WeChat](https://developers.weixin.qq.com/miniprogram/dev/framework/).

---

## Scripts

| Command | Does |
| ------- | ---- |
| `npm run dev:weapp` | Build and watch for WeChat |
| `npm run build:weapp` | Production build (use before uploading) |
| `npm run dev:h5` / `build:h5` | Browser version |
| `npm run typecheck`, `npm run lint` | Check the code |

## Project Structure

```text
src/
├── app.config.ts        # pages and tab bar
├── app.tsx, app.scss    # providers, global styles
├── pages/
│   ├── index/           # home
│   ├── items/           # sample list: create, read, delete
│   ├── item/            # sample edit page: update
│   └── me/              # sign in, bind WeChat, delete account
├── components/
│   ├── primitives/      # button/, field/
│   └── templates/       # page/
├── services/            # data: index.ts + mock/, rest/
├── contexts/            # *.context.tsx
├── hooks/               # use-*.ts
├── utils/               # *.util.ts
└── types/
config/                  # Taro build settings
project.config.json      # DevTools settings and AppID
.env.development, .env.production
```

## Data: Services

Pages import from `@/services`. One line in `src/services/index.ts` picks the source:

| Provider | Use it when | Notes |
| -------- | ----------- | ----- |
| `mock` (default) | Learning, building UI | Saved on the device. Fake sign-in: never release it |
| `rest` | You run template-node or template-nest | Real accounts and data |

## Using your own API (real WeChat login)

1. In the API's `.env`, set `WECHAT_MINI_APPID` and `WECHAT_MINI_SECRET`, then start it. **The AppSecret stays on the server, never in this app.**
2. Set `TARO_APP_API_URL` in `.env.development`, and change `services/index.ts` to `./rest`.
3. In DevTools, 详情 > 本地设置, tick **不校验合法域名** (skip domain checks) so `http://localhost` works. On a real phone use your computer's network IP.

How login works: `Taro.login()` gives a one-time `code`, the server trades it with WeChat for the person's `openid`, then returns its own tokens. The app never sees WeChat's secrets.

Use `PUT`, not `PATCH`: WeChat's request has no `PATCH`.

### One account, several ways to sign in

* "Sign in with WeChat" opens the account that WeChat is bound to, or creates a new one.
* A WeChat user can add an email and password on the **Me** page; an email user can bind WeChat. Both then open the same account.
* A WeChat that already belongs to another account cannot be moved. Sign out and sign in with it instead.
* To bind to an existing email account, sign in with email **first**, then tap Bind WeChat.

## Releasing

1. Register a Mini Program (a test account cannot release). What you can register, and which features you get, depends on whether you register as an individual or a company, and on your country. Check this before building anything that needs it.
2. Host your API on **https** on a domain with an **ICP filing (备案)**, and add it under 开发 > 开发设置 > 服务器域名. Raw IPs and localhost are rejected.
3. In the console, fill in the **用户隐私保护指引** (privacy guide) describing what you collect.
4. Switch `services/` off `mock`, set `TARO_APP_API_URL` in `.env.production`, run `npm run build:weapp`.
5. In DevTools click **上传 (Upload)**.
6. In the console, 版本管理: make it a 体验版 (trial) for testers, then **提交审核** (submit for review), then **发布** (release).

Review tips: let people look around before asking them to sign in, offer account deletion (on the Me page), and provide a test account.

## Conventions

* Files and folders: lowercase kebab-case with a role suffix: `user.context.tsx`, `items.rest.ts`, `use-items.ts`
* Pages are folders with `index.tsx` and `index.config.ts` (Taro's convention)
* Each component gets its own folder with `styles.scss`
* Components and types: `PascalCase`; functions and variables: `camelCase`
* CSS: BEM; `h-` prefix for helpers; CSS variable tokens
* `@/` means `src/`

## Trimming Checklist

- [ ] `services/mock/` (before release) or `services/rest/`
- [ ] Sample `items` and `item` pages
- [ ] H5: `@tarojs/plugin-platform-h5`, the `h5` scripts and the `h5` block in `config/`
- [ ] `notes.txt`

Before the first commit of a new project, uncomment `.env*` in `.gitignore`.

## Changelog
See [CHANGELOG.md](CHANGELOG.md).
