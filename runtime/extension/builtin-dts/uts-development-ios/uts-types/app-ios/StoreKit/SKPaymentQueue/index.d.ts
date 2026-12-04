import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as StoreKit from 'StoreKit';

/**
 * A queue of payment transactions to be processed by the App Store.
 */
export class SKPaymentQueue extends ObjectiveC.NSObject{
    /**
     * A delegate that provides information needed to complete transactions.
     */
    delegate: StoreKit.SKPaymentQueueDelegate
    /**
     * The current App Store storefront for the payment queue.
     */
    storefront: StoreKit.SKStorefront
    static default(): SKPaymentQueue;
    /**
     * Indicates whether the user is allowed to make payments.
     */
    static canMakePayments(): Swift.Bool;
    /**
     * Adds a payment request to the queue.
     * @paramLabel _
     */
    add(param1: StoreKit.SKPayment): void;
    /**
     * Asks the payment queue to restore previously completed purchases, providing an opaque identifier for the user’s account.
     */
    restoreCompletedTransactions(): void;
    /**
     * Asks the payment queue to restore previously completed purchases, providing an opaque identifier for the user’s account.
     * @paramLabel withApplicationUsername
     */
    restoreCompletedTransactions(withApplicationUsername: Swift.String): void;
    /**
     * Notifies the App Store that the app finished processing the transaction.
     * @paramLabel _
     */
    finishTransaction(param1: StoreKit.SKPaymentTransaction): void;
    /**
     * Adds a set of downloads to the download list.
     * @paramLabel _
     */
    start(param1: StoreKit.SKDownload[]): void;
    /**
     * Pauses a set of downloads.
     * @paramLabel _
     */
    pause(param1: StoreKit.SKDownload[]): void;
    /**
     * Resumes a set of downloads.
     * @paramLabel _
     */
    resume(param1: StoreKit.SKDownload[]): void;
    /**
     * Removes a set of downloads from the download list.
     * @paramLabel _
     */
    cancel(param1: StoreKit.SKDownload[]): void;
    /**
     * Adds a payment request to the queue.
     * @paramLabel _
     */
    add(param1: StoreKit.SKPaymentTransactionObserver): void;
    /**
     * Removes an observer from the payment queue.
     * @paramLabel _
     */
    remove(param1: StoreKit.SKPaymentTransactionObserver): void;
    /**
     * An array of all active payment queue observers.
     */
    transactionObservers: StoreKit.SKPaymentTransactionObserver[]
    /**
     * Returns an array of pending transactions.
     */
    transactions: StoreKit.SKPaymentTransaction[]
    /**
     * Asks the system to display the price consent sheet if the user hasn’t yet responded to a subscription price increase.
     */
    showPriceConsentIfNeeded(): void;
    /**
     * Displays a sheet that enables users to redeem subscription offer codes that you configure in App Store Connect.
     */
    presentCodeRedemptionSheet(): void;
    constructor();
}