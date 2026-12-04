import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as PassKit from 'PassKit';

/**
 * The properties of a pass used as a ticket for the Suica transportation system.
 */
export class PKSuicaPassProperties extends PassKit.PKTransitPassProperties{
    /**
     * Instantiates a Suica pass properties object that contains the properties supported in the specified pass.
     * @paramLabel for
     */
    constructor(_for: PassKit.PKPass);
    /**
     * The current usable stored value on the transit card.
     */
    transitBalance: Foundation.NSDecimalNumber
    /**
     * The currency code associated with the balance on the pass.
     */
    transitBalanceCurrencyCode: Swift.String
    /**
     * A Boolean value that indicates whether the transit pass has tapped in at a station and has not tapped out.
     */
    isInStation: Swift.Bool
    /**
     * A Boolean value that indicates whether the pass has tapped in at a Shinkansen Station and has not tapped out.
     */
    isInShinkansenStation: Swift.Bool
    /**
     * A Boolean value that indicates how the balance can be used.
     */
    isBalanceAllowedForCommute: Swift.Bool
    /**
     * A Boolean value that determines whether the terminal provides feedback if the balance is low after a deduction.
     */
    isLowBalanceGateNotificationEnabled: Swift.Bool
    /**
     * A Boolean value that indicates whether the customer has redeemed the Green Car ticket.
     */
    isGreenCarTicketUsed: Swift.Bool
    /**
     * A Boolean value that indicates whether the transit pass issuer disabled the pass.
     */
    isBlacklisted: Swift.Bool
    /**
     * Instantiates a Suica pass properties object that contains the properties supported in the specified pass.
     */
    constructor();
    /**
     * A Boolean value that indicates whether the pass issuer disabled the pass.
     */
    isBlocked: Swift.Bool
}