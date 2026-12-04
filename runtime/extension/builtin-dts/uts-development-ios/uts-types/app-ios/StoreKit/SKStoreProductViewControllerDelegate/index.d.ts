import * as StoreKit from 'StoreKit';

/**
 * A protocol called when the user dismisses the store screen.
 */
export interface SKStoreProductViewControllerDelegate<SKStoreProductViewControllerDelegate> extends NSObjectProtocol{
    /**
     * Called when the user dismisses the store screen.
     * @paramLabel _
     */
    productViewControllerDidFinish<SKStoreProductViewControllerDelegate>(param1: StoreKit.SKStoreProductViewController): void;
}