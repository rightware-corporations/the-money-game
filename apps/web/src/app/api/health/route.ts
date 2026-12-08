import type { HealthResponse } from '@tmg/contracts';
export function GET(){return Response.json({status:'ok',scope:'application'} satisfies HealthResponse,{headers:{'Cache-Control':'no-store'}});}
