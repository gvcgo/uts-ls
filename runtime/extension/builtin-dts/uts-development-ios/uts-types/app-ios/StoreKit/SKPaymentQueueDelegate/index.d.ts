import * as StoreKit from 'StoreKit';
import * as Swift from 'Swift';

/**
 * The protocol implemented to provide information needed to complete transactions.
 */
export interface SKPaymentQueueDelegate<SKPaymentQueueDelegate> extends NSObjectProtocol{
    /**
     * Asks the delegate if the transaction should continue if the device's App Store storefront has changed during a transaction.
     * @paramLabel _
     * @paramLabel shouldContinue
     * @paramLabel in
     */
    paymentQueue<SKPaymentQueueDelegate>(param1: StoreKit.SKPaymentQueue, shouldContinue: StoreKit.SKPaymentTransaction, _in: StoreKit.SKStorefront): Swift.Bool;
    /**
     * Asks the delegate whether to immediately display a price consent sheet.
     * @paramLabel _
     */
    paymentQueueShouldShowPriceConsent<SKPaymentQueueDelegate>(param1: StoreKit.SKPaymentQueue): Swift.Bool;
}