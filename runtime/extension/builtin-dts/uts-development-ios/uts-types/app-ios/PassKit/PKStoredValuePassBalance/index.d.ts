export * from "./BalanceType"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as PassKit from 'PassKit';
import * as Swift from 'Swift';

/**
 * An object that represents a balance that’s available for transactions, such as points or money.
 */
export class PKStoredValuePassBalance extends ObjectiveC.NSObject{
    /**
     * The ISO 4217 currency code of the balance.
     */
    currencyCode: Swift.String
    /**
     * The type of value that the balance represents, such as money or points.
     */
    balanceType: PassKit.PKStoredValuePassBalance.BalanceType
    /**
     * The date that the balance expires.
     */
    expiryDate: Foundation.Date
    /**
     * The current balance of a stored-value pass in money or points.
     */
    amount: Foundation.Decimal
}