export * from "./PaymentType"

import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as AppIntents from 'AppIntents';

export class IntentPaymentMethod{
    /**
     * @paramLabel type
     * @paramLabel name
     * @paramLabel identificationHint
     * @paramLabel icon
     */
    constructor(type: AppIntents.IntentPaymentMethod.PaymentType, name: Foundation.LocalizedStringResource, identificationHint: Swift.String, icon: AppIntents.DisplayRepresentation.Image);
    paymentType: AppIntents.IntentPaymentMethod.PaymentType
    name: Swift.String
    icon: AppIntents.DisplayRepresentation.Image
    identificationHint: Swift.String
    static typeDisplayRepresentation: AppIntents.TypeDisplayRepresentation
    displayRepresentation: AppIntents.DisplayRepresentation
    static defaultResolverSpecification: AppIntents.EmptyResolverSpecification<AppIntents.IntentPaymentMethod>
}