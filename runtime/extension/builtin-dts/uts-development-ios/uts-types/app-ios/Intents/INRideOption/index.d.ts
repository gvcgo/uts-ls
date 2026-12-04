import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Intents from 'Intents';

export class INRideOption extends ObjectiveC.NSObject{
    /**
     * @paramLabel name
     * @paramLabel estimatedPickupDate
     */
    constructor(name: Swift.String, estimatedPickupDate: Foundation.Date);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    name: Swift.String
    estimatedPickupDate: Foundation.Date
    priceRange: Intents.INPriceRange
    disclaimerMessage: Swift.String
    availablePartySizeOptions: Intents.INRidePartySizeOption[]
    availablePartySizeOptionsSelectionPrompt: Swift.String
    specialPricing: Swift.String
    specialPricingBadgeImage: Intents.INImage
    fareLineItems: Intents.INRideFareLineItem[]
    userActivityForBookingInApplication: Foundation.NSUserActivity
    identifier: Swift.String
    usesMeteredFare: Swift.Bool
}