export * from "./Index"
export * from "./Value"
export * from "./Key"

import * as Swift from 'Swift';
import * as CoreMedia from 'CoreMedia';

export namespace CMFormatDescription{
    /**
     * A type that describes format description extensions.
     */
    export class Extensions{
        constructor();
        /**
         * @paramLabel base
         */
        constructor(base: );
        startIndex: CoreMedia.CMFormatDescription.Extensions.Index
        endIndex: CoreMedia.CMFormatDescription.Extensions.Index
        /**
         * Returns an index that is the specified distance from the given index, unless that distance is beyond a given limiting index.
         * @paramLabel after
         */
        index(after: CoreMedia.CMFormatDescription.Extensions.Index): CoreMedia.CMFormatDescription.Extensions.Index;
        /**
         * @paramLabel into
         */
        hash(into: Swift.Hasher): void;
        hashValue: Swift.Int
    }
}