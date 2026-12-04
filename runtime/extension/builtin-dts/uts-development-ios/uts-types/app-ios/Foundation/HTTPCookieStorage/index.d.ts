import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A container that manages the storage of cookies. 
 */
export class HTTPCookieStorage extends ObjectiveC.NSObject{
    /**
     * The shared cookie storage instance.
     */
    static shared: Foundation.HTTPCookieStorage
    /**
     * Returns the cookie storage instance for the container associated with the specified app group identifier.
     * @paramLabel forGroupContainerIdentifier
     */
    static sharedCookieStorage(forGroupContainerIdentifier: Swift.String): Foundation.HTTPCookieStorage;
    /**
     * The cookie storage’s cookies.
     */
    cookies: Foundation.HTTPCookie[]
    /**
     * Stores a specified cookie in the cookie storage if the cookie accept policy permits.
     * @paramLabel _
     */
    setCookie(param1: Foundation.HTTPCookie): void;
    /**
     * Deletes the specified cookie from the cookie storage.
     * @paramLabel _
     */
    deleteCookie(param1: Foundation.HTTPCookie): void;
    /**
     * Removes cookies that were stored after a given date.
     * @paramLabel since
     */
    removeCookies(since: Foundation.Date): void;
    /**
     * Returns all the cookie storage’s cookies that are sent to a specified URL.
     * @paramLabel for
     */
    cookies(_for: Foundation.URL): Foundation.HTTPCookie[];
    /**
     * Adds an array of cookies to the cookie storage if the storage’s cookie acceptance policy permits.
     * @paramLabel _
     * @paramLabel for
     * @paramLabel mainDocumentURL
     */
    setCookies(param1: Foundation.HTTPCookie[], _for: Foundation.URL, mainDocumentURL: Foundation.URL): void;
    /**
     * The cookie storage’s cookie accept policy.
     */
    cookieAcceptPolicy: Foundation.HTTPCookie.AcceptPolicy
    /**
     * Returns all of the cookie storage’s cookies, sorted according to a given set of sort descriptors.
     * @paramLabel using
     */
    sortedCookies(using: Foundation.NSSortDescriptor[]): Foundation.HTTPCookie[];
    constructor();
    /**
     * Stores an array of cookies in the cookie storage, on behalf of the provided task, if the cookie accept policy permits.
     * @paramLabel _
     * @paramLabel for
     */
    storeCookies(param1: Foundation.HTTPCookie[], _for: Foundation.URLSessionTask): void;
    /**
     * Fetches cookies relevant to the specified task and passes them to the completion handler.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    getCookiesFor(param1: Foundation.URLSessionTask, completionHandler: (param0: (Foundation.HTTPCookie[]))=> void): void;
    /**
     * Returns all the cookie storage’s cookies that are sent to a specified URL.
     * @paramLabel for
     */
    cookies(_for: Foundation.URLSessionTask): Foundation.HTTPCookie[];
}