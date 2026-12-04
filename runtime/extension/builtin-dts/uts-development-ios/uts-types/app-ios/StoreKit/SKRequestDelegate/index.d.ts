import * as StoreKit from 'StoreKit';

/**
 * Common methods that are implemented by delegates for any subclass of the 
 abstract class.
 */
export interface SKRequestDelegate<SKRequestDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate that the request has completed.
     * @paramLabel _
     */
    requestDidFinish<SKRequestDelegate>(param1: StoreKit.SKRequest): void;
    /**
     * Tells the delegate that the request failed to execute.
     * @paramLabel _
     * @paramLabel didFailWithError
     */
    request<SKRequestDelegate>(param1: StoreKit.SKRequest, didFailWithError: Error): void;
}