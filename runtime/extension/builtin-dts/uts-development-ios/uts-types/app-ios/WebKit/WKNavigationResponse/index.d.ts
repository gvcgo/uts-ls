import * as ObjectiveC from 'ObjectiveC';
import * as WebKit from 'WebKit';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export class WKNavigationResponse extends ObjectiveC.NSObject{
    isForMainFrame: Swift.Bool
    response: Foundation.URLResponse
    canShowMIMEType: Swift.Bool
    constructor();
}