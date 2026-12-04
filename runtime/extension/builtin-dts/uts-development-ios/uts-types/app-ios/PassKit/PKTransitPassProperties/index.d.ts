import * as ObjectiveC from 'ObjectiveC';
import * as PassKit from 'PassKit';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * The properties of a transit pass.
 */
export class PKTransitPassProperties extends PassKit.PKStoredValuePassProperties{
    /**
     * The current usable stored value on the transit card.
     */
    transitBalance: Foundation.NSDecimalNumber
    /**
     * The currency code associated with the balance on the pass.
     */
    transitBalanceCurrencyCode: Swift.String
    /**
     * A Boolean value that indicates the transit pass issuer disabled the pass.
     */
    isBlacklisted: Swift.Bool
    /**
     * The date that the transit card expires.
     */
    expirationDate: Foundation.Date
    /**
     * A Boolean value that indicates whether the transit pass has tapped in at a station and has not tapped out.
     */
    isInStation: Swift.Bool
    /**
     * @paramLabel for
     */
    constructor(_for: PassKit.PKPass);
    constructor();
    /**
     * A Boolean value that indicates the pass issuer disabled the pass.
     */
    isBlocked: Swift.Bool
}