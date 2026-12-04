import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INCurrencyAmount extends ObjectiveC.NSObject{
    /**
     * @paramLabel amount
     * @paramLabel currencyCode
     */
    constructor(amount: Foundation.NSDecimalNumber, currencyCode: Swift.String);
    amount: Foundation.NSDecimalNumber
    currencyCode: Swift.String
}