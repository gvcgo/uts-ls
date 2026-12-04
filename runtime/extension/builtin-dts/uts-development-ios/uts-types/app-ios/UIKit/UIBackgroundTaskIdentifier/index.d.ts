import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * A unique token that identifies a request to run in the background.
 */
export class UIBackgroundTaskIdentifier{
    /**
     * Creates a new instance with the specified raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.Int);
    rawValue: Swift.Int
    /**
     * A token that indicates an invalid task request.
     */
    static invalid: UIKit.UIBackgroundTaskIdentifier
}