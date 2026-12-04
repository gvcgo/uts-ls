import Chain from '../../../../../dc/squareup/okhttp3/Interceptor/Chain';
import InternalCache from '../../../../../dc/squareup/okhttp3/internal/cache/InternalCache';
import Headers from '../../../../../dc/squareup/okhttp3/Headers';
import Interceptor from '../../../../../dc/squareup/okhttp3/Interceptor';
import Response from '../../../../../dc/squareup/okhttp3/Response';
import Class from '../../../../../java/lang/Class';
import CacheRequest from '../../../../../dc/squareup/okhttp3/internal/cache/CacheRequest';
export default class CacheInterceptor implements Interceptor {
    public static class: Class<CacheInterceptor>;
    public cache: InternalCache;
    public constructor(param0: InternalCache);
    public intercept(param0: Chain): Response;
    public static isContentSpecificHeader(param0: string): boolean;
    public static isEndToEnd(param0: string): boolean;
}
