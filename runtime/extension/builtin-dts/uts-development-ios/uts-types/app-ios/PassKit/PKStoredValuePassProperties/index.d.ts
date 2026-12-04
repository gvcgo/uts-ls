import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as PassKit from 'PassKit';

/**
 * An object that represents the properties of a pass that contains a balance used for specific transactions, such as a transit pass or loyalty card.
 */
export class PKStoredValuePassProperties extends ObjectiveC.NSObject{
    /**
     * Creates a stored-value pass properties object for the specified pass.
     * @paramLabel for
     */
    constructor(_for: PassKit.PKPass);
    /**
     * A Boolean value that indicates the pass issuer disabled a stored-value pass.
     */
    isBlacklisted: Swift.Bool
    /**
     * The expiration date of a pass.
     */
    expirationDate: Foundation.Date
    /**
     * The amount available for transactions for a service represented by a stored-value pass.
     */
    balances: PassKit.PKStoredValuePassBalance[]
    /**
     * Creates a stored-value pass properties object for the specified pass.
     */
    constructor();
    /**
     * A Boolean value that indicates the pass issuer disabled a stored-value pass.
     */
    isBlocked: Swift.Bool
}