import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace Date{
    export namespace FormatStyle{
        export namespace Symbol{
            export namespace VerbatimHour{
                /**
                 * A type that specifies a clock representation for the format of an hour.
                 */
                export class Clock{
                    /**
                     * A clock that portrays the hour using a 12-hour clock.
                     */
                    static twelveHour: Foundation.Date.FormatStyle.Symbol.VerbatimHour.Clock
                    /**
                     * A clock that portrays the hour using a 24-hour clock.
                     */
                    static twentyFourHour: Foundation.Date.FormatStyle.Symbol.VerbatimHour.Clock
                    /**
                     * Hashes the essential components of the value by feeding them into the given hasher.
                     * @paramLabel into
                     */
                    hash(into: Swift.Hasher): void;
                    /**
                     * Encodes the value into the given encoder.
                     * @paramLabel to
                     */
                    encode(to: Swift.Encoder): void;
                    /**
                     * The hash value of the style format.
                     */
                    hashValue: Swift.Int
                    /**
                     * Creates a new instance by decoding from the given decoder.
                     * @paramLabel from
                     */
                    constructor(from: Swift.Decoder);
                }
            }
        }
    }
}