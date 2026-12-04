import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Intents from 'Intents';

export class INRideFareLineItem extends ObjectiveC.NSObject{
    /**
     * @paramLabel title
     * @paramLabel price
     * @paramLabel currencyCode
     */
    constructor(title: Swift.String, price: Foundation.NSDecimalNumber, currencyCode: Swift.String);
    title: Swift.String
    price: Foundation.NSDecimalNumber
    currencyCode: Swift.String
}