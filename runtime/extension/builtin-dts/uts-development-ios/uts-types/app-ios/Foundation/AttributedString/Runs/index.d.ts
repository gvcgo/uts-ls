export * from "./AttributesSlice5"
export * from "./AttributesSlice4"
export * from "./AttributesSlice3"
export * from "./AttributesSlice2"
export * from "./AttributesSlice1"
export * from "./Run"
export * from "./Index"

import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export namespace AttributedString{
    /**
     * An iterable view into segments of the attributed string, each of which indicates where a run of identical attributes begins or ends.
     */
    export class Runs{
        description: Swift.String
        /**
         * Returns the first index where the specified value appears in the collection.
         * @paramLabel before
         */
        index(before: Foundation.AttributedString.Runs.Index): Foundation.AttributedString.Runs.Index;
        /**
         * Returns the first index where the specified value appears in the collection.
         * @paramLabel after
         */
        index(after: Foundation.AttributedString.Runs.Index): Foundation.AttributedString.Runs.Index;
        startIndex: Foundation.AttributedString.Runs.Index
        endIndex: Foundation.AttributedString.Runs.Index
    }
}