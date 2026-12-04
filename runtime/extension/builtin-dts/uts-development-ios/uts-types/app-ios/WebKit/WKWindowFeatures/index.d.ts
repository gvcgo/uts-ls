import * as ObjectiveC from 'ObjectiveC';
import * as WebKit from 'WebKit';
import * as Foundation from 'Foundation';

export class WKWindowFeatures extends ObjectiveC.NSObject{
    menuBarVisibility: Foundation.NSNumber
    statusBarVisibility: Foundation.NSNumber
    toolbarsVisibility: Foundation.NSNumber
    allowsResizing: Foundation.NSNumber
    x: Foundation.NSNumber
    y: Foundation.NSNumber
    width: Foundation.NSNumber
    height: Foundation.NSNumber
    constructor();
}