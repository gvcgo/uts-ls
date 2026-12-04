import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INBalanceAmount extends ObjectiveC.NSObject{
    /**
     * @paramLabel amount
     * @paramLabel balanceType
     */
    constructor(amount: Foundation.NSDecimalNumber, balanceType: Intents.INBalanceType);
    /**
     * @paramLabel amount
     * @paramLabel currencyCode
     */
    constructor(amount: Foundation.NSDecimalNumber, currencyCode: Swift.String);
    amount: Foundation.NSDecimalNumber
    balanceType: Intents.INBalanceType
    currencyCode: Swift.String
}