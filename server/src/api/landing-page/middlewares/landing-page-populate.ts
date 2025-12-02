/**
 * `landing-page-populate` middleware
 */

import type { Core } from '@strapi/strapi';

export default (config, { strapi }: { strapi: Core.Strapi }) => {

  const populate = {
    blocks: {
      on: {
        "block.hero": {
          populate: {
            links: true,
            image: true
          }
        }
      }
    }
  }

  // Add your own logic here.
  return async (ctx, next) => {
    console.dir(ctx.query, { depth: null });
    ctx.query.populate = populate;
    strapi.log.info('In landing-page-populate middleware.');
    await next();
  };
};
