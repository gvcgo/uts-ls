import ByteString from '../../../../../dc/squareup/okio/ByteString';
import HttpUrl from '../../../../../dc/squareup/okhttp3/HttpUrl';
import CookieJar from '../../../../../dc/squareup/okhttp3/CookieJar';
import Set from '../../../../../java/util/Set';
import Response from '../../../../../dc/squareup/okhttp3/Response';
import Buffer from '../../../../../dc/squareup/okio/Buffer';
import List from '../../../../../java/util/List';
import Headers from '../../../../../dc/squareup/okhttp3/Headers';
import Request from '../../../../../dc/squareup/okhttp3/Request';
import Class from '../../../../../java/lang/Class';
export default class HttpHeaders {
    public static class: Class<HttpHeaders>;
    public static parseSeconds(param0: string, param1: number): number;
    public static skipWhitespace(param0: string, param1: number): number;
    public static varyHeaders(param0: Headers, param1: Headers): Headers;
    public static skipUntil(param0: string, param1: number, param2: string): number;
    public static varyFields(param0: Headers): Set<any>;
    public static contentLength(param0: Response): number;
    public static contentLength(param0: Headers): number;
    public static varyHeaders(param0: Response): Headers;
    public static hasBody(param0: Response): boolean;
    public static parseChallenges(param0: Headers, param1: string): List<any>;
    public static receiveHeaders(param0: CookieJar, param1: HttpUrl, param2: Headers): void;
    public static varyMatches(param0: Response, param1: Headers, param2: Request): boolean;
    public static hasVaryAll(param0: Response): boolean;
    public static hasVaryAll(param0: Headers): boolean;
}
