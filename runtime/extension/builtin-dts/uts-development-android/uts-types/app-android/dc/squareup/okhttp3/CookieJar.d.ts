import HttpUrl from '../../../dc/squareup/okhttp3/HttpUrl';
import List from '../../../java/util/List';
import Class from '../../../java/lang/Class';
export default interface CookieJar {
    static NO_COOKIES: CookieJar;
    saveFromResponse(param0: HttpUrl, param1: List<any>): void;
    loadForRequest(param0: HttpUrl): List<any>;
}
