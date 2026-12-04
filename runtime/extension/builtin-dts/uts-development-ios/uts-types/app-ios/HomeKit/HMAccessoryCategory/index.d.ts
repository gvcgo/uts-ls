import * as ObjectiveC from 'ObjectiveC';
import * as HomeKit from 'HomeKit';
import * as Swift from 'Swift';

/**
 * A category for a HomeKit accessory.
 */
export class HMAccessoryCategory extends ObjectiveC.NSObject{
    /**
     * The category to which this accessory belongs.
     */
    categoryType: Swift.String
    /**
     * A localized description of the category.
     */
    localizedDescription: Swift.String
    constructor();
}