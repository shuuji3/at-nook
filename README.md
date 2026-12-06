# 📔 at-nook

**at-nook** /ət ˈnʊk/ is an atproto posts reader web app designed to provide a calm, comfortable experience without distractions. it aims to make users feel as if they are reading (or writing) at their own cozy nook at home.

built with [Nuxt](https://npmx.dev/package/nuxt) and [atcute](https://npmx.dev/package/@atcute/client). also check [credits page](https://at-nook.shuuji3.xyz/credits).

## guiding principles

- **pseudo-physical experience**: using physical cues such as paper, photos, books, stationery, and handwritten fonts
- **single author-centered continuous view**: presenting an author's posts like a handwritten notebook, rather than a typical timeline or feed mixing multiple authors into a single column
- **time to reflect**: helping users pause to reflect on their thoughts while reading or writing

## alpha version

this is currently an **alpha** version. this means:

- the app is still in an exploratory phase and is subject to drastic UI changes
- some core features are not yet implemented as I'm still finding what feels best to me
- it is still uncertain if/when the project will reach a beta version

## development

### run dev server

```shell
pnpm install
pnpm dev
```

you may need to configure oauth flow to use `localhost` callback and ensure `public/oauth-client-metadata.json` is publicly accessible from your pds.

### run prod build preview

```shell
pnpm build
pnpm preview
```
