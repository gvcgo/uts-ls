import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Intents from 'Intents';

export class INPaymentMethod extends ObjectiveC.NSObject{
    /**
     * @paramLabel type
     * @paramLabel name
     * @paramLabel identificationHint
     * @paramLabel icon
     */
    constructor(type: Intents.INPaymentMethodType, name: Swift.String, identificationHint: Swift.String, icon: Intents.INImage);
    type: Intents.INPaymentMethodType
    name: Swift.String
    icon: Intents.INImage
    identificationHint: Swift.String
    static applePay(): INPaymentMethod;
}