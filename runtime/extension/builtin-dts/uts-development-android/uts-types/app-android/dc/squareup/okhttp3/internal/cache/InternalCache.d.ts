import Request from '../../../../../dc/squareup/okhttp3/Request';
import CacheStrategy from '../../../../../dc/squareup/okhttp3/internal/cache/CacheStrategy';
import Response from '../../../../../dc/squareup/okhttp3/Response';
import Class from '../../../../../java/lang/Class';
import CacheRequest from '../../../../../dc/squareup/okhttp3/internal/cache/CacheRequest';
export default interface InternalCache {
    get(param0: Request): Response;
    trackResponse(param0: CacheStrategy): void;
    put(param0: Response): CacheRequest;
    update(param0: Response, param1: Response): void;
    remove(param0: Request): void;
    trackConditionalCacheHit(): void;
}
