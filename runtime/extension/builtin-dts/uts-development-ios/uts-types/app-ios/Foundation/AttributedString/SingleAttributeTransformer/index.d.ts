import * as Foundation from 'Foundation';
import * as U from 'U';
import * as T from 'T';
import * as Swift from 'Swift';

export namespace AttributedString{
    export class SingleAttributeTransformer<T>{
        /**
         * The range of the attribute in the attributed string.
         */
        range: Swift.Range<Foundation.AttributedString.Index>
        /**
         * The value of the attribute.
         */
        value: T.Value
        /**
         * @paramLabel with
         * @paramLabel value
         */
        replace<T, U>(_with: U, value: U.Value): void;
        /**
         * @paramLabel with
         * @paramLabel value
         */
        replace<T, U>(_with: Swift.KeyPath<Foundation.AttributeDynamicLookup, U>, value: U.Value): void;
    }
}