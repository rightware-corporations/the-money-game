import { getSeasonCatalog } from '@tmg/server';
export function GET(){return Response.json(getSeasonCatalog());}
