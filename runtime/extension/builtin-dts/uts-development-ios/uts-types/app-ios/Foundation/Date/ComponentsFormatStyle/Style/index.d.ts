import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace Date{
    export namespace ComponentsFormatStyle{
        export class Style{
            static wide: Foundation.Date.ComponentsFormatStyle.Style
            static abbreviated: Foundation.Date.ComponentsFormatStyle.Style
            static condensedAbbreviated: Foundation.Date.ComponentsFormatStyle.Style
            static narrow: Foundation.Date.ComponentsFormatStyle.Style
            static spellOut: Foundation.Date.ComponentsFormatStyle.Style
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
}