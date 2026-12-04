import * as ObjectiveC from 'ObjectiveC';
import * as WebKit from 'WebKit';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export class WKFrameInfo extends ObjectiveC.NSObject{
    isMainFrame: Swift.Bool
    request: Foundation.URLRequest
    securityOrigin: WebKit.WKSecurityOrigin
    webView: WebKit.WKWebView
    constructor();
}