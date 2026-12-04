import * as ObjectiveC from 'ObjectiveC';
import * as StoreKit from 'StoreKit';
import * as UIKit from 'UIKit';

/**
 * An object that controls the process of requesting App Store ratings and reviews from users.
 */
export class SKStoreReviewController extends ObjectiveC.NSObject{
    /**
     * Tells StoreKit to ask the user to rate or review your app, if appropriate.
     */
    static requestReview(): void;
    /**
     * Tells StoreKit to ask the user to rate or review your app, if appropriate.
     * @paramLabel in
     */
    static requestReview(_in: UIKit.UIWindowScene): void;
    constructor();
}