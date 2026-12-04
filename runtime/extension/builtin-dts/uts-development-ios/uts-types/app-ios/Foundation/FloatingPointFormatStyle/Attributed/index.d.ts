import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace FloatingPointFormatStyle{
    export class Attributed<Value>{
        /**
         * @paramLabel _
         */
        format<Value>(param1: Value): Foundation.AttributedString;
        /**
         * @paramLabel _
         */
        locale<Value>(param1: Foundation.Locale): Foundation.FloatingPointFormatStyle;
        /**
         * @paramLabel into
         */
        hash<Value>(into: Swift.Hasher): void;
        /**
         * @paramLabel to
         */
        encode<Value>(to: Swift.Encoder): void;
        hashValue: Swift.Int
        /**
         * @paramLabel from
         */
        constructor<Value>(from: Swift.Decoder);
    }
}