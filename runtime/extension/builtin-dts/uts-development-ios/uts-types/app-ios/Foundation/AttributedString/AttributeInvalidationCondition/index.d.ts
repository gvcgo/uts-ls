import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace AttributedString{
    export class AttributeInvalidationCondition{
        static textChanged: Foundation.AttributedString.AttributeInvalidationCondition
        /**
         * @paramLabel _
         */
        static attributeChanged<T>(param1: T): Foundation.AttributedString.AttributeInvalidationCondition;
        /**
         * @paramLabel _
         */
        static attributeChanged<T>(param1: Swift.KeyPath<Foundation.AttributeDynamicLookup, T>): Foundation.AttributedString.AttributeInvalidationCondition;
        /**
         * @paramLabel into
         */
        hash(into: Swift.Hasher): void;
        hashValue: Swift.Int
    }
}