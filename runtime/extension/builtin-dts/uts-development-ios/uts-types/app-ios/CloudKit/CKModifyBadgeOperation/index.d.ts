import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CloudKit from 'CloudKit';

/**
 * An operation that sets the value of the app icon’s badge. 
 */
export class CKModifyBadgeOperation extends CloudKit.CKOperation{
    /**
     * Creates an operation that sets the value of the app icon’s badge. 
     */
    constructor();
    /**
     * Creates an operation that sets the value of the app icon’s badge. 
     * @paramLabel badgeValue
     */
    constructor(badgeValue: Swift.Int);
    /**
     * The value that the app icon’s badge displays.  
     */
    badgeValue: Swift.Int
    /**
     * The block to execute with the results of the operation.
     */
    modifyBadgeCompletionBlock: (param0: (Error))=> void
}