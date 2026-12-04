import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INPriceRange extends ObjectiveC.NSObject{
    /**
     * @paramLabel firstPrice
     * @paramLabel secondPrice
     * @paramLabel currencyCode
     */
    constructor(firstPrice: Foundation.NSDecimalNumber, secondPrice: Foundation.NSDecimalNumber, currencyCode: Swift.String);
    /**
     * @paramLabel maximumPrice
     * @paramLabel currencyCode
     */
    constructor(maximumPrice: Foundation.NSDecimalNumber, currencyCode: Swift.String);
    /**
     * @paramLabel minimumPrice
     * @paramLabel currencyCode
     */
    constructor(minimumPrice: Foundation.NSDecimalNumber, currencyCode: Swift.String);
    /**
     * @paramLabel price
     * @paramLabel currencyCode
     */
    constructor(price: Foundation.NSDecimalNumber, currencyCode: Swift.String);
    minimumPrice: Foundation.NSDecimalNumber
    maximumPrice: Foundation.NSDecimalNumber
    currencyCode: Swift.String
}