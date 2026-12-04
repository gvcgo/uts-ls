import * as ObjectiveC from 'ObjectiveC';
import * as WebKit from 'WebKit';
import * as Foundation from 'Foundation';

export class WKHTTPCookieStore extends ObjectiveC.NSObject{
    /**
     * @paramLabel _
     */
    getAllCookies(param1: (param0: (Foundation.HTTPCookie[]))=> void): void;
    allCookies(): Foundation.HTTPCookie[];
    /**
     * @paramLabel _
     * @paramLabel completionHandler
     */
    setCookie(param1: Foundation.HTTPCookie, completionHandler: (param0: void)=> void): void;
    /**
     * @paramLabel _
     */
    setCookie(param1: Foundation.HTTPCookie): void;
    /**
     * @paramLabel _
     * @paramLabel completionHandler
     */
    delete(param1: Foundation.HTTPCookie, completionHandler: (param0: void)=> void): void;
    /**
     * @paramLabel _
     */
    deleteCookie(param1: Foundation.HTTPCookie): void;
    /**
     * @paramLabel _
     */
    add(param1: WebKit.WKHTTPCookieStoreObserver): void;
    /**
     * @paramLabel _
     */
    remove(param1: WebKit.WKHTTPCookieStoreObserver): void;
}