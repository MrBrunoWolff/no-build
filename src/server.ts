/**
 * The whole server. No build step, no framework, no dependencies.
 *
 * Bun 1.4's `dir:` route serves ../public directly — directory index, correct
 * content types, ETags with 304 replies, and Range requests — which is every
 * feature express.static was here for. That is what lets this repo finally
 * live up to its name: express, tsx, ts-node, nodemon and @types/express are
 * all gone, and `bun --hot` provides the reload that nodemon was for.
 *
 * `import.meta.dir` replaces `__dirname`, which was a latent bug: this package
 * is "type": "module", where __dirname does not exist. It only ever worked
 * because tsx transpiled the file to CommonJS first.
 */
const publicDir = new URL("../public/", import.meta.url).pathname;

const server = Bun.serve({
  port: Number(process.env.PORT ?? 3000),
  routes: {
    "/*": { dir: publicDir },
  },
});

console.log(`Server running at ${server.url}`);
