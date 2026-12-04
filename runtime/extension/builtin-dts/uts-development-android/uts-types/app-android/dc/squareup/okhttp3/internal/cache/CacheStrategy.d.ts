import Factory from '../../../../../dc/squareup/okhttp3/internal/cache/CacheStrategy/Factory';
import Request from '../../../../../dc/squareup/okhttp3/Request';
import Response from '../../../../../dc/squareup/okhttp3/Response';
import Class from '../../../../../java/lang/Class';
export default class CacheStrategy {
    public static class: Class<CacheStrategy>;
    public networkRequest: Request;
    public cacheResponse: Response;
    static Factory: typeof Factory;
    public constructor(param0: Request, param1: Response);
    public static isCacheable(param0: Response, param1: Request): boolean;
}
