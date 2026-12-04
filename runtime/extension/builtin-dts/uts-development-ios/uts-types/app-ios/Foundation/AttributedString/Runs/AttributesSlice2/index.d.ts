export * from "./Iterator"

import * as Foundation from 'Foundation';

export namespace AttributedString{
    export namespace Runs{
        export class AttributesSlice2<T, U>{
            makeIterator<T, U>(): Foundation.AttributedString.Runs.AttributesSlice2;
            startIndex: Foundation.AttributedString.Index
            endIndex: Foundation.AttributedString.Index
            /**
             * @paramLabel before
             */
            index<T, U>(before: Foundation.AttributedString.Index): Foundation.AttributedString.Index;
            /**
             * @paramLabel after
             */
            index<T, U>(after: Foundation.AttributedString.Index): Foundation.AttributedString.Index;
        }
    }
}