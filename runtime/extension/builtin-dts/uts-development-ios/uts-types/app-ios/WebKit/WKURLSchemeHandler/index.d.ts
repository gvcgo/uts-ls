import * as WebKit from 'WebKit';

export interface WKURLSchemeHandler<WKURLSchemeHandler> extends NSObjectProtocol{
    /**
     * @paramLabel _
     * @paramLabel start
     */
    webView<WKURLSchemeHandler>(param1: WebKit.WKWebView, start: WebKit.WKURLSchemeTask): void;
    /**
     * @paramLabel _
     * @paramLabel stop
     */
    webView<WKURLSchemeHandler>(param1: WebKit.WKWebView, stop: WebKit.WKURLSchemeTask): void;
}