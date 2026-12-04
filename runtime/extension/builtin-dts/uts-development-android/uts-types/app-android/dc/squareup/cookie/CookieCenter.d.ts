import List from '../../../java/util/List';
import Class from '../../../java/lang/Class';
import ICookieProvider from '../../../dc/squareup/cookie/CookieCenter/ICookieProvider';
export default class CookieCenter {
    public static class: Class<CookieCenter>;
    public static providers: List<any>;
    static ICookieProvider: typeof ICookieProvider;
    public constructor();
    public static removeAllCookie(): string;
    public static removeSessionCookie(): string;
    public static registerProvider(param0: ICookieProvider): void;
    public static getCookies(param0: string): string;
    public static unRegisterProvider(param0: ICookieProvider): void;
    public static putCookies(param0: string, param1: string): void;
}
