import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace Date{
    export namespace FormatStyle{
        export namespace Symbol{
            export namespace Hour{
                /**
                 * The format style of the string representation of the day period, before or after noon, in a date.
                 */
                export class AMPMStyle{
                    /**
                     * A type that hides the day period marker.
                     */
                    static omitted: Foundation.Date.FormatStyle.Symbol.Hour.AMPMStyle
                    /**
                     * A type that specifies the narrow day period if the locale prefers using day period with hour.
                     */
                    static narrow: Foundation.Date.FormatStyle.Symbol.Hour.AMPMStyle
                    /**
                     * A type that specifies the abbreviated day period for when the locale prefers using day period with hour.
                     */
                    static abbreviated: Foundation.Date.FormatStyle.Symbol.Hour.AMPMStyle
                    /**
                     * A type that represents the wide day period if the locale prefers using day period with hour.
                     */
                    static wide: Foundation.Date.FormatStyle.Symbol.Hour.AMPMStyle
                    /**
                     * Hashes the essential components of the value by feeding them into the given hasher.
                     * @paramLabel into
                     */
                    hash(into: Swift.Hasher): void;
                    /**
                     * Encodes this value into the given encoder.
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