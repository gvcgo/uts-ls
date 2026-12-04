import * as ObjectiveC from 'ObjectiveC';
import * as WebKit from 'WebKit';
import * as Swift from 'Swift';

export class WKFindConfiguration extends ObjectiveC.NSObject{
    backwards: Swift.Bool
    caseSensitive: Swift.Bool
    wraps: Swift.Bool
    constructor();
}