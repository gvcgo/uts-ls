import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as StoreKit from 'StoreKit';

/**
 * A view controller that provides a page where the user can purchase media from the App Store.
 */
export class SKStoreProductViewController extends UIKit.UIViewController{
    /**
     * The store view controller’s delegate.
     */
    delegate: StoreKit.SKStoreProductViewControllerDelegate
    /**
     * Loads a new product screen to display.
     * @paramLabel withParameters
     * @paramLabel completionBlock
     */
    loadProduct(withParameters: , completionBlock: (param0: [Swift.Bool, Error])=> void): void;
    /**
     * Loads a new product screen to display.
     * @paramLabel withParameters
     */
    loadProduct(withParameters: ): Swift.Bool;
    /**
     * Loads a new product screen to display.
     * @paramLabel withParameters
     * @paramLabel impression
     * @paramLabel completionBlock
     */
    loadProduct(withParameters: , impression: StoreKit.SKAdImpression, completionBlock: (param0: [Swift.Bool, Error])=> void): void;
    /**
     * Loads a new product screen to display.
     * @paramLabel withParameters
     * @paramLabel impression
     */
    loadProduct(withParameters: , impression: StoreKit.SKAdImpression): Swift.Bool;
    /**
     * @paramLabel nibName
     * @paramLabel bundle
     */
    constructor(nibName: Swift.String, bundle: Foundation.Bundle);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}