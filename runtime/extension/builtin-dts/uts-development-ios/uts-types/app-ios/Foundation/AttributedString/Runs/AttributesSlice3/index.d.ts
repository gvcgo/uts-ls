export * from "./Iterator"

import * as Foundation from 'Foundation';

export namespace AttributedString{
    export namespace Runs{
        export class AttributesSlice3<T, U, V>{
            makeIterator<T, U, V>(): Foundation.AttributedString.Runs.AttributesSlice3;
            startIndex: Foundation.AttributedString.Index
            endIndex: Foundation.AttributedString.Index
            /**
             * @paramLabel before
             */
            index<T, U, V>(before: Foundation.AttributedString.Index): Foundation.AttributedString.Index;
            /**
             * @paramLabel after
             */
            index<T, U, V>(after: Foundation.AttributedString.Index): Foundation.AttributedString.Index;
        }
    }
}