import * as ObjectiveC from 'ObjectiveC';
import * as StoreKit from 'StoreKit';

/**
 * An abstract class that represents a request to the App Store.
 */
export class SKRequest extends ObjectiveC.NSObject{
    /**
     * The delegate of the request object.
     */
    delegate: StoreKit.SKRequestDelegate
    /**
     * Cancels a previously started request.
     */
    cancel(): void;
    /**
     * Sends the request to the Apple App Store.
     */
    start(): void;
    constructor();
}