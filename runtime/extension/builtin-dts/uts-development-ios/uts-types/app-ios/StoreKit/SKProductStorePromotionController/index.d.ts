import * as ObjectiveC from 'ObjectiveC';
import * as StoreKit from 'StoreKit';

/**
 * A product promotion controller for customizing the order and visibility of in-app purchases per device. 
 */
export class SKProductStorePromotionController extends ObjectiveC.NSObject{
    static default(): SKProductStorePromotionController;
    /**
     * Reads the visibility setting of a promoted product in the App Store for this device. 
     * @paramLabel for
     * @paramLabel completionHandler
     */
    fetchStorePromotionVisibility(_for: StoreKit.SKProduct, completionHandler: (param0: [StoreKit.SKProductStorePromotionVisibility, Error])=> void): void;
    /**
     * @paramLabel for
     */
    promotionVisibility(_for: StoreKit.SKProduct): StoreKit.SKProductStorePromotionVisibility;
    /**
     * Updates the visibility of the product on the App Store, per device. 
     * @paramLabel storePromotionVisibility
     * @paramLabel for
     * @paramLabel completionHandler
     */
    update(storePromotionVisibility: StoreKit.SKProductStorePromotionVisibility, _for: StoreKit.SKProduct, completionHandler: (param0: (Error))=> void): void;
    /**
     * Updates the visibility of the product on the App Store, per device. 
     * @paramLabel promotionVisibility
     * @paramLabel for
     */
    update(promotionVisibility: StoreKit.SKProductStorePromotionVisibility, _for: StoreKit.SKProduct): void;
    /**
     * Reads the product order override that determines the promoted product order on this device. 
     * @paramLabel completionHandler
     */
    fetchStorePromotionOrder(completionHandler: (param0: [StoreKit.SKProduct[], Error])=> void): void;
    promotionOrder(): StoreKit.SKProduct[];
    /**
     * Updates the visibility of the product on the App Store, per device. 
     * @paramLabel storePromotionOrder
     * @paramLabel completionHandler
     */
    update(storePromotionOrder: StoreKit.SKProduct[], completionHandler: (param0: (Error))=> void): void;
    /**
     * Updates the visibility of the product on the App Store, per device. 
     * @paramLabel promotionOrder
     */
    update(promotionOrder: StoreKit.SKProduct[]): void;
    constructor();
}