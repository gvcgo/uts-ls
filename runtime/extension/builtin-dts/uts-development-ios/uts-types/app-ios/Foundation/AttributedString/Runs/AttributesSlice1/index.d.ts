export * from "./Iterator"

import * as Foundation from 'Foundation';

export namespace AttributedString{
    export namespace Runs{
        export class AttributesSlice1<T>{
            makeIterator<T>(): Foundation.AttributedString.Runs.AttributesSlice1;
            startIndex: Foundation.AttributedString.Index
            endIndex: Foundation.AttributedString.Index
            /**
             * @paramLabel before
             */
            index<T>(before: Foundation.AttributedString.Index): Foundation.AttributedString.Index;
            /**
             * @paramLabel after
             */
            index<T>(after: Foundation.AttributedString.Index): Foundation.AttributedString.Index;
        }
    }
}