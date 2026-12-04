import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as WebKit from 'WebKit';

export class WKBackForwardList extends ObjectiveC.NSObject{
    currentItem: WebKit.WKBackForwardListItem
    backItem: WebKit.WKBackForwardListItem
    forwardItem: WebKit.WKBackForwardListItem
    /**
     * @paramLabel at
     */
    item(at: Swift.Int): WebKit.WKBackForwardListItem;
    backList: WebKit.WKBackForwardListItem[]
    forwardList: WebKit.WKBackForwardListItem[]
    constructor();
}