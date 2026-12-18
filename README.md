# Babu Data Center

A responsive Babu Data Center landing page built with React 19, JavaScript,
CSS, Redux Toolkit, React Router, and Vite.

## Run locally

```sh
npm install
npm run dev
```

Create a production build with `npm run build`, or preview it with
`npm run preview`.

## Pages

- `/` — Home
- `/about` — About
- `/services` — Services
- `/contact` — Contact
- `/overview` — Infrastructure overview
- `/network` — Network
- `/security` — Security
- `/backup` — Backup and recovery

Shared UI lives in `src/components`, page components live in `src/pages`, and
page content lives in `src/data`. UI elements expose stable `data-testid`
attributes for automated tests.

The contact form is a front-end demo and does not send submissions to a
server. Connect it to a backend or form service to receive messages.