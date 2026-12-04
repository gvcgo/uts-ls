import * as AppIntents from 'AppIntents';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export class IntentCurrencyAmount{
    amount: Foundation.Decimal
    currencyCode: Swift.String
    /**
     * @paramLabel amount
     * @paramLabel currencyCode
     */
    constructor(amount: Foundation.Decimal, currencyCode: Swift.String);
    /**
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    hashValue: Swift.Int
    static typeDisplayRepresentation: AppIntents.TypeDisplayRepresentation
    displayRepresentation: AppIntents.DisplayRepresentation
    static defaultResolverSpecification: AppIntents.EmptyResolverSpecification<AppIntents.IntentCurrencyAmount>
}