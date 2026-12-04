import * as Swift from 'Swift';
import * as StoreKit from 'StoreKit';

/**
 * A set of methods that process transactions, unlock purchased functionality, and continue promoted in-app purchases.
 */
export interface SKPaymentTransactionObserver<SKPaymentTransactionObserver> extends NSObjectProtocol{
    /**
     * Tells an observer that the user is no longer entitled to one or more family-shared purchases.
     * @paramLabel _
     * @paramLabel updatedTransactions
     */
    paymentQueue<SKPaymentTransactionObserver>(param1: StoreKit.SKPaymentQueue, updatedTransactions: StoreKit.SKPaymentTransaction[]): void;
    /**
     * Tells an observer that the user is no longer entitled to one or more family-shared purchases.
     * @paramLabel _
     * @paramLabel removedTransactions
     */
    paymentQueue<SKPaymentTransactionObserver>(param1: StoreKit.SKPaymentQueue, removedTransactions: StoreKit.SKPaymentTransaction[]): void;
    /**
     * Tells an observer that the user is no longer entitled to one or more family-shared purchases.
     * @paramLabel _
     * @paramLabel restoreCompletedTransactionsFailedWithError
     */
    paymentQueue<SKPaymentTransactionObserver>(param1: StoreKit.SKPaymentQueue, restoreCompletedTransactionsFailedWithError: Error): void;
    /**
     * Tells the observer that the payment queue has finished sending restored transactions.
     * @paramLabel _
     */
    paymentQueueRestoreCompletedTransactionsFinished<SKPaymentTransactionObserver>(param1: StoreKit.SKPaymentQueue): void;
    /**
     * Tells an observer that the user is no longer entitled to one or more family-shared purchases.
     * @paramLabel _
     * @paramLabel updatedDownloads
     */
    paymentQueue<SKPaymentTransactionObserver>(param1: StoreKit.SKPaymentQueue, updatedDownloads: StoreKit.SKDownload[]): void;
    /**
     * Tells an observer that the user is no longer entitled to one or more family-shared purchases.
     * @paramLabel _
     * @paramLabel shouldAddStorePayment
     * @paramLabel for
     */
    paymentQueue<SKPaymentTransactionObserver>(param1: StoreKit.SKPaymentQueue, shouldAddStorePayment: StoreKit.SKPayment, _for: StoreKit.SKProduct): Swift.Bool;
    /**
     * Tells the observer that the storefront for the payment queue has changed.
     * @paramLabel _
     */
    paymentQueueDidChangeStorefront<SKPaymentTransactionObserver>(param1: StoreKit.SKPaymentQueue): void;
    /**
     * Tells an observer that the user is no longer entitled to one or more family-shared purchases.
     * @paramLabel _
     * @paramLabel didRevokeEntitlementsForProductIdentifiers
     */
    paymentQueue<SKPaymentTransactionObserver>(param1: StoreKit.SKPaymentQueue, didRevokeEntitlementsForProductIdentifiers: Swift.String[]): void;
}