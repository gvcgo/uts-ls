import CookieJar from '../../../../../dc/squareup/okhttp3/CookieJar';
import Builder from '../../../../../dc/squareup/okhttp3/Request/Builder';
import Response from '../../../../../dc/squareup/okhttp3/Response';
import Chain from '../../../../../dc/squareup/okhttp3/Interceptor/Chain';
import List from '../../../../../java/util/List';
import Headers from '../../../../../dc/squareup/okhttp3/Headers';
import Map from '../../../../../java/util/Map';
import Interceptor from '../../../../../dc/squareup/okhttp3/Interceptor';
import Class from '../../../../../java/lang/Class';
import Comparator from '../../../../../java/util/Comparator';
export default class BridgeInterceptor implements Interceptor {
    public static class: Class<BridgeInterceptor>;
    public constructor(param0: CookieJar);
    public intercept(param0: Chain): Response;
    public static addCookies(param0: Builder, param1: Map<any, any>): void;
    public static buildCookieHeader(param0: List<any>): string;
    public static toMultimap(param0: Headers, param1: string): Map<any, any>;
}
