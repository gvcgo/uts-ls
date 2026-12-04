import * as ObjectiveC from 'ObjectiveC';
import * as WebKit from 'WebKit';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';

export class WKSnapshotConfiguration extends ObjectiveC.NSObject{
    rect: CoreFoundation.CGRect
    snapshotWidth: Foundation.NSNumber
    afterScreenUpdates: Swift.Bool
    constructor();
}