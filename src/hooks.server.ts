import type { Handle } from '@sveltejs/kit/hooks';
import { paraglideMiddleware } from '#lib/paraglide/server.js';
import { getTextDirection } from '#lib/paraglide/runtime.js';

const paraglideHandle: Handle = ({ event, resolve }) =>
  paraglideMiddleware(
    event.request,
    ({ request: localizedRequest, locale }) => {
      const localizedEvent = {
        ...event,
        request: localizedRequest,
      };

      return resolve(localizedEvent, {
        transformPageChunk: ({ html }) => {
          return html
            .replace('%lang%', locale)
            .replace('%dir%', getTextDirection(locale));
        },
      });
    },
  );

export const handle: Handle = paraglideHandle;
