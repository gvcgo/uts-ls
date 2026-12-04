import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as WebKit from 'WebKit';

export class WKNavigationAction extends ObjectiveC.NSObject{
    sourceFrame: WebKit.WKFrameInfo
    targetFrame: WebKit.WKFrameInfo
    navigationType: WebKit.WKNavigationType
    request: Foundation.URLRequest
    shouldPerformDownload: Swift.Bool
    constructor();
}