import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace Date{
    export namespace ComponentsFormatStyle{
        export class Field{
            static year: Foundation.Date.ComponentsFormatStyle.Field
            static month: Foundation.Date.ComponentsFormatStyle.Field
            static week: Foundation.Date.ComponentsFormatStyle.Field
            static day: Foundation.Date.ComponentsFormatStyle.Field
            static hour: Foundation.Date.ComponentsFormatStyle.Field
            static minute: Foundation.Date.ComponentsFormatStyle.Field
            static second: Foundation.Date.ComponentsFormatStyle.Field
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