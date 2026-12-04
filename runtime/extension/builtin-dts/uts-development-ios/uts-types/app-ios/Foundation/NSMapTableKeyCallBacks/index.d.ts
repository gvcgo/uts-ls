import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * The function pointers used to configure behavior of 
 with respect to key elements within a map table.
 */
export class NSMapTableKeyCallBacks{
    constructor();
    /**
     * @paramLabel hash
     * @paramLabel isEqual
     * @paramLabel retain
     * @paramLabel release
     * @paramLabel describe
     * @paramLabel notAKeyMarker
     */
    constructor(hash: (param0: [Foundation.NSMapTable<AnyObject, AnyObject>, Swift.UnsafeRawPointer])=> Swift.Int, isEqual: (param0: [Foundation.NSMapTable<AnyObject, AnyObject>, Swift.UnsafeRawPointer, Swift.UnsafeRawPointer])=> ObjectiveC.ObjCBool, retain: (param0: [Foundation.NSMapTable<AnyObject, AnyObject>, Swift.UnsafeRawPointer])=> void, release: (param0: [Foundation.NSMapTable<AnyObject, AnyObject>, Swift.UnsafeMutableRawPointer])=> void, describe: (param0: [Foundation.NSMapTable<AnyObject, AnyObject>, Swift.UnsafeRawPointer])=> Swift.String, notAKeyMarker: Swift.UnsafeRawPointer);
}