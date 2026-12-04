export * from "./RedirectPolicy"

import * as ObjectiveC from 'ObjectiveC';
import * as WebKit from 'WebKit';
import * as Foundation from 'Foundation';

export class WKDownload extends ObjectiveC.NSObject{
    originalRequest: Foundation.URLRequest
    webView: WebKit.WKWebView
    delegate: WebKit.WKDownloadDelegate
    /**
     * @paramLabel _
     */
    cancel(param1: (param0: (Foundation.Data))=> void): void;
    cancel(): Foundation.Data;
    constructor();
}