import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * Defines a structure that contains the function pointers used to configure behavior of 
 with respect to elements within a hash table.
 */
export class NSHashTableCallBacks{
    constructor();
    /**
     * @paramLabel hash
     * @paramLabel isEqual
     * @paramLabel retain
     * @paramLabel release
     * @paramLabel describe
     */
    constructor(hash: (param0: [Foundation.NSHashTable<AnyObject>, Swift.UnsafeRawPointer])=> Swift.Int, isEqual: (param0: [Foundation.NSHashTable<AnyObject>, Swift.UnsafeRawPointer, Swift.UnsafeRawPointer])=> ObjectiveC.ObjCBool, retain: (param0: [Foundation.NSHashTable<AnyObject>, Swift.UnsafeRawPointer])=> void, release: (param0: [Foundation.NSHashTable<AnyObject>, Swift.UnsafeMutableRawPointer])=> void, describe: (param0: [Foundation.NSHashTable<AnyObject>, Swift.UnsafeRawPointer])=> Swift.String);
}