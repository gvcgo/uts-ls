import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export interface AnyIntentValue<AnyIntentValue, Self.Value> extends Sendable{
    isOptional: Swift.Bool
    title: Foundation.LocalizedStringResource
}