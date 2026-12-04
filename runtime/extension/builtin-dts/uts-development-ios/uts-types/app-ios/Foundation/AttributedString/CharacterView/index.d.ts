import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace AttributedString{
    /**
     * A view into the underlying storage of the attributed string, as Unicode characters.
     */
    export class CharacterView{
        /**
         * Creates a new collection containing the specified number of a single, repeated value.
         */
        constructor();
        startIndex: Foundation.AttributedString.Index
        endIndex: Foundation.AttributedString.Index
        /**
         * Returns the first index where the specified value appears in the collection.
         * @paramLabel before
         */
        index(before: Foundation.AttributedString.Index): Foundation.AttributedString.Index;
        /**
         * Returns the first index where the specified value appears in the collection.
         * @paramLabel after
         */
        index(after: Foundation.AttributedString.Index): Foundation.AttributedString.Index;
        /**
         * @paramLabel _
         * @paramLabel with
         */
        replaceSubrange<C>(param1: Swift.Range<Foundation.AttributedString.Index>, _with: C): void;
    }
}