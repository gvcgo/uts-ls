import * as ObjectiveC from 'ObjectiveC';
import * as WebKit from 'WebKit';
import * as Swift from 'Swift';

export class WKWebsiteDataRecord extends ObjectiveC.NSObject{
    displayName: Swift.String
    dataTypes: Swift.Set<Swift.String>
    constructor();
}