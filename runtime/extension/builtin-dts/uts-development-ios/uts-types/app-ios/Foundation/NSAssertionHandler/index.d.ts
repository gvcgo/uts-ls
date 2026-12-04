import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';

/**
 * An object that logs an assertion to the console.
 */
export class NSAssertionHandler extends ObjectiveC.NSObject{
    /**
     * Returns the 
 object associated with the current thread.
     */
    static current: Foundation.NSAssertionHandler
    constructor();
}