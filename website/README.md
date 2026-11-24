# MTDP website

The Vue 3 application runs on GitHub Pages at https://axtadam.github.io/MTDP1.0/. The manuscript entry point is http://mtdp.bioinf.org.cn/.

Use Node.js 22. From `website/`, run `npm ci` and `npm run dev` for local development. Run `npm run build` for a production build and `npm run preview` to serve it at `/MTDP1.0/`. Section links use hash routes so they work when opened directly on Pages.

The public Excel tables live in `../data/`. Browse tables, literature filters and study details read the corresponding JSON snapshots in `public/data/`. Visualization also has chart series in `src/views/Visualization.vue`. When updating the tables, update the affected snapshots and chart series together and compare their study IDs to the reference workbook. Data Pack downloads the main branch ZIP from the repository.

GitHub Actions builds and publishes `dist/` after website changes on main. In Settings → Pages, select GitHub Actions. The manuscript domain uses URL forwarding with a frame. Its administrator can keep the public address by setting the frame destination to `https://axtadam.github.io/MTDP1.0/` after the Pages release is live.
