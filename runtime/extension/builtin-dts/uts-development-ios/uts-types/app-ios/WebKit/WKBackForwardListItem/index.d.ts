import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export class WKBackForwardListItem extends ObjectiveC.NSObject{
    url: Foundation.URL
    title: Swift.String
    initialURL: Foundation.URL
}