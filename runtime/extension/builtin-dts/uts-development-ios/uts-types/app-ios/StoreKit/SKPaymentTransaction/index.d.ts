import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as StoreKit from 'StoreKit';

/**
 * An object in the payment queue.
 */
export class SKPaymentTransaction extends ObjectiveC.NSObject{
    /**
     * An object describing the error that occurred while processing the transaction.
     */
    error: Error
    /**
     * The transaction that was restored by the App Store.
     */
    original: StoreKit.SKPaymentTransaction
    /**
     * The payment for the transaction.
     */
    payment: StoreKit.SKPayment
    /**
     * An array of download objects representing the downloadable content associated with the transaction.
     */
    downloads: StoreKit.SKDownload[]
    /**
     * The date the transaction was added to the App Store’s payment queue.
     */
    transactionDate: Foundation.Date
    /**
     * A string that uniquely identifies a successful payment transaction.
     */
    transactionIdentifier: Swift.String
    /**
     * The current state of the transaction.
     */
    transactionState: StoreKit.SKPaymentTransactionState
    constructor();
}