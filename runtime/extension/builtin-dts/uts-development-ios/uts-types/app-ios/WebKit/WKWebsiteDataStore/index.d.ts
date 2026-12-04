import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as WebKit from 'WebKit';

export class WKWebsiteDataStore extends ObjectiveC.NSObject{
    static default(): WebKit.WKWebsiteDataStore;
    static nonPersistent(): WebKit.WKWebsiteDataStore;
    isPersistent: Swift.Bool
    static allWebsiteDataTypes(): Swift.Set<Swift.String>;
    /**
     * @paramLabel ofTypes
     * @paramLabel completionHandler
     */
    fetchDataRecords(ofTypes: Swift.Set<Swift.String>, completionHandler: (param0: (WebKit.WKWebsiteDataRecord[]))=> void): void;
    /**
     * @paramLabel ofTypes
     */
    dataRecords(ofTypes: Swift.Set<Swift.String>): WebKit.WKWebsiteDataRecord[];
    /**
     * @paramLabel ofTypes
     * @paramLabel for
     * @paramLabel completionHandler
     */
    removeData(ofTypes: Swift.Set<Swift.String>, _for: WebKit.WKWebsiteDataRecord[], completionHandler: (param0: void)=> void): void;
    /**
     * @paramLabel ofTypes
     * @paramLabel for
     */
    removeData(ofTypes: Swift.Set<Swift.String>, _for: WebKit.WKWebsiteDataRecord[]): void;
    /**
     * @paramLabel ofTypes
     * @paramLabel modifiedSince
     * @paramLabel completionHandler
     */
    removeData(ofTypes: Swift.Set<Swift.String>, modifiedSince: Foundation.Date, completionHandler: (param0: void)=> void): void;
    /**
     * @paramLabel ofTypes
     * @paramLabel modifiedSince
     */
    removeData(ofTypes: Swift.Set<Swift.String>, modifiedSince: Foundation.Date): void;
    httpCookieStore: WebKit.WKHTTPCookieStore
}