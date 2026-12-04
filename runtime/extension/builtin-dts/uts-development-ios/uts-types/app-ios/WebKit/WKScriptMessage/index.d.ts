import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as WebKit from 'WebKit';

export class WKScriptMessage extends ObjectiveC.NSObject{
    body: any
    webView: WebKit.WKWebView
    frameInfo: WebKit.WKFrameInfo
    name: Swift.String
    world: WebKit.WKContentWorld
    constructor();
}