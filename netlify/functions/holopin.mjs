// Netlify serves functions/holopin.js at /api/holopin. All the logic lives there;
// this wrapper only passes the API key in from Netlify's environment.
import { handler } from '../../functions/holopin.js';

export default async (request) =>
  handler(request, { HOLOPIN_API_KEY: Netlify.env.get('HOLOPIN_API_KEY') });

export const config = { path: '/api/holopin' };
