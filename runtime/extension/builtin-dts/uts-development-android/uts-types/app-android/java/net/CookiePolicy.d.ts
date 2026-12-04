import HttpCookie from '../../java/net/HttpCookie';
import Class from '../../java/lang/Class';
import URI from '../../java/net/URI';
export default interface CookiePolicy {
    static ACCEPT_NONE: CookiePolicy;
    static ACCEPT_ALL: CookiePolicy;
    static ACCEPT_ORIGINAL_SERVER: CookiePolicy;
    shouldAccept(param0: URI, param1: HttpCookie): boolean;
}
