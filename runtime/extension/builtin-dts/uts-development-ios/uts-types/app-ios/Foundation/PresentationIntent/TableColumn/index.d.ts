export * from "./Alignment"

import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace PresentationIntent{
    export class TableColumn{
        alignment: Foundation.PresentationIntent.TableColumn.Alignment
        /**
         * @paramLabel alignment
         */
        constructor(alignment: Foundation.PresentationIntent.TableColumn.Alignment);
        /**
         * @paramLabel into
         */
        hash(into: Swift.Hasher): void;
        /**
         * @paramLabel to
         */
        encode(to: Swift.Encoder): void;
        hashValue: Swift.Int
        /**
         * @paramLabel from
         */
        constructor(from: Swift.Decoder);
    }
}