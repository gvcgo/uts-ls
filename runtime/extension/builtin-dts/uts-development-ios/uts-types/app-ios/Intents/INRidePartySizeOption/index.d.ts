import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INRidePartySizeOption extends ObjectiveC.NSObject{
    /**
     * @paramLabel partySizeRange
     * @paramLabel sizeDescription
     * @paramLabel priceRange
     */
    constructor(partySizeRange: Foundation._NSRange, sizeDescription: Swift.String, priceRange: Intents.INPriceRange);
    partySizeRange: Foundation._NSRange
    sizeDescription: Swift.String
    priceRange: Intents.INPriceRange
}