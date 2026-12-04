import ValueCallback from '../../android/webkit/ValueCallback';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import WebView from '../../android/webkit/WebView';
export default class CookieManager {
    public static class: Class<CookieManager>;
    public constructor();
    public removeAllCookie(): void;
    public removeAllCookies(param0: ValueCallback<any>): void;
    public flush(): void;
    public setAcceptThirdPartyCookies(param0: WebView, param1: boolean): void;
    public acceptThirdPartyCookies(param0: WebView): boolean;
    public removeSessionCookies(param0: ValueCallback<any>): void;
    public setAcceptCookie(param0: boolean): void;
    public setCookie(param0: string, param1: string): void;
    public getCookie(param0: string): string;
    public removeSessionCookie(): void;
    protected clone(): Object;
    public acceptCookie(): boolean;
    public setCookie(param0: string, param1: string, param2: ValueCallback<any>): void;
    public hasCookies(): boolean;
    public removeExpiredCookie(): void;
    public static allowFileSchemeCookies(): boolean;
    public static setAcceptFileSchemeCookies(param0: boolean): void;
    public static getInstance(): CookieManager;
}
