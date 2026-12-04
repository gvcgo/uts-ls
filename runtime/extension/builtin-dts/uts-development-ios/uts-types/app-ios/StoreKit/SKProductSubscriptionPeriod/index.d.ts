import * as ObjectiveC from 'ObjectiveC';
import * as StoreKit from 'StoreKit';
import * as Swift from 'Swift';

/**
 * An object containing the subscription period duration information.
 */
export class SKProductSubscriptionPeriod extends ObjectiveC.NSObject{
    /**
     * The number of units per subscription period.
     */
    numberOfUnits: Swift.Int
    /**
     * The increment of time that a subscription period is specified in.
     */
    unit: StoreKit.SKProduct.PeriodUnit
    constructor();
}