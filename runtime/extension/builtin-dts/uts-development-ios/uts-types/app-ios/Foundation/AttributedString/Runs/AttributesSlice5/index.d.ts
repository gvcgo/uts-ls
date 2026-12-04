export * from "./Iterator"

import * as Foundation from 'Foundation';

export namespace AttributedString{
    export namespace Runs{
        export class AttributesSlice5<T, U, V, W, X>{
            makeIterator<T, U, V, W, X>(): Foundation.AttributedString.Runs.AttributesSlice5;
            startIndex: Foundation.AttributedString.Index
            endIndex: Foundation.AttributedString.Index
            /**
             * @paramLabel before
             */
            index<T, U, V, W, X>(before: Foundation.AttributedString.Index): Foundation.AttributedString.Index;
            /**
             * @paramLabel after
             */
            index<T, U, V, W, X>(after: Foundation.AttributedString.Index): Foundation.AttributedString.Index;
        }
    }
}