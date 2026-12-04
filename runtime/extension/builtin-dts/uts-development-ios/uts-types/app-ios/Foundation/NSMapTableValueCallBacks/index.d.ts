import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * The function pointers used to configure behavior of 
 with respect to value elements within a map table.
 */
export class NSMapTableValueCallBacks{
    constructor();
    /**
     * @paramLabel retain
     * @paramLabel release
     * @paramLabel describe
     */
    constructor(retain: (param0: [Foundation.NSMapTable<AnyObject, AnyObject>, Swift.UnsafeRawPointer])=> void, release: (param0: [Foundation.NSMapTable<AnyObject, AnyObject>, Swift.UnsafeMutableRawPointer])=> void, describe: (param0: [Foundation.NSMapTable<AnyObject, AnyObject>, Swift.UnsafeRawPointer])=> Swift.String);
}