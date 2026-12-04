import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as WebKit from 'WebKit';

export class WKContentWorld extends ObjectiveC.NSObject{
    static page: WebKit.WKContentWorld
    static defaultClient: WebKit.WKContentWorld
    /**
     * @paramLabel name
     */
    static world(name: Swift.String): WebKit.WKContentWorld;
    name: Swift.String
}