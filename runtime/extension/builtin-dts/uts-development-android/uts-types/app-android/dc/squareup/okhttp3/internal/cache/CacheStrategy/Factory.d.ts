import Date from '../../../../../../java/util/Date';
import Request from '../../../../../../dc/squareup/okhttp3/Request';
import CacheStrategy from '../../../../../../dc/squareup/okhttp3/internal/cache/CacheStrategy';
import Response from '../../../../../../dc/squareup/okhttp3/Response';
import Class from '../../../../../../java/lang/Class';
export default class Factory {
    public static class: Class<Factory>;
    public request: Request;
    public cacheResponse: Response;
    public nowMillis: number;
    public constructor(param0: number, param1: Request, param2: Response);
    public get(): CacheStrategy;
}
