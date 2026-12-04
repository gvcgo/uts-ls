import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace Date{
    export namespace FormatStyle{
        export namespace Symbol{
            export namespace VerbatimHour{
                /**
                 * A type that specifies the start of a clock representation for the format of a hour.
                 */
                export class HourCycle{
                    /**
                     * A hour cycle that indicates a clock that starts at zero.
                     */
                    static zeroBased: Foundation.Date.FormatStyle.Symbol.VerbatimHour.HourCycle
                    /**
                     * A hour cycle that indicates a clock that starts at one.
                     */
                    static oneBased: Foundation.Date.FormatStyle.Symbol.VerbatimHour.HourCycle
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