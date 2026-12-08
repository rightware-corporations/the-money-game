export type CatalogEpisode = Readonly<{ id:string; position:number; title:string; description:string }>;
export type SeasonCatalog = Readonly<{ id:string; title:string; status:'preview'; episodes:readonly CatalogEpisode[] }>;
export type HealthResponse = Readonly<{status:'ok';scope:'application'}>;
// Planned contracts, not implemented endpoints.
export type ApiErrorCode = 'UNAUTHENTICATED' | 'FORBIDDEN' | 'NOT_FOUND' | 'INVALID_INPUT' | 'CONFLICT' | 'UNAVAILABLE';
export type ApiError = Readonly<{ error: { code: ApiErrorCode; message: string; requestId: string } }>;
export type OrderStatus = 'pending' | 'paid' | 'cancelled' | 'refunded';
export type PaymentStatus = 'pending' | 'verified' | 'failed' | 'refunded';
export type Money = Readonly<{ currency: 'MZN'; minorUnits: number }>;
export type OrderSummary = Readonly<{ id:string; seasonId:string; status:OrderStatus; total:Money }>;
export type PlaybackGrant = Readonly<{ url:string; expiresAt:string }>;
export type ProgressUpdate = Readonly<{ positionSeconds:number; revision:number }>;
