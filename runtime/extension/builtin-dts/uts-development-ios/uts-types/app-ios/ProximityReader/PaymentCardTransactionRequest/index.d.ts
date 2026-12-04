export * from "./TransactionType"

import * as ProximityReader from 'ProximityReader';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A request for a contactless purchase or refund that includes the purchase amount and currency information.
 */
export class PaymentCardTransactionRequest{
    /**
     * The amount of the purchase or refund, in the requested currency.
     */
    amount: Foundation.Decimal
    /**
     * The ISO 4217 code that indicates the currency type.
     */
    currencyCode: Swift.String
    /**
     * The type of transaction, which is either a purchase or a refund.
     */
    type: ProximityReader.PaymentCardTransactionRequest.TransactionType
    /**
     * Creates a new transaction request for the specified amount in the designated currency.
     * @paramLabel amount
     * @paramLabel currencyCode
     * @paramLabel for
     */
    constructor(amount: Foundation.Decimal, currencyCode: Swift.String, _for: ProximityReader.PaymentCardTransactionRequest.TransactionType);
}