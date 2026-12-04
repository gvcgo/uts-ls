export * from "./Iterator"

import * as Foundation from 'Foundation';

export namespace AttributedString{
    export namespace Runs{
        export class AttributesSlice4<T, U, V, W>{
            makeIterator<T, U, V, W>(): Foundation.AttributedString.Runs.AttributesSlice4;
            startIndex: Foundation.AttributedString.Index
            endIndex: Foundation.AttributedString.Index
            /**
             * @paramLabel before
             */
            index<T, U, V, W>(before: Foundation.AttributedString.Index): Foundation.AttributedString.Index;
            /**
             * @paramLabel after
             */
            index<T, U, V, W>(after: Foundation.AttributedString.Index): Foundation.AttributedString.Index;
        }
    }
}