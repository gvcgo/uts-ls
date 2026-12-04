import * as WebKit from 'WebKit';

export interface WKHTTPCookieStoreObserver<WKHTTPCookieStoreObserver> extends NSObjectProtocol{
    /**
     * @paramLabel in
     */
    cookiesDidChange<WKHTTPCookieStoreObserver>(_in: WebKit.WKHTTPCookieStore): void;
}