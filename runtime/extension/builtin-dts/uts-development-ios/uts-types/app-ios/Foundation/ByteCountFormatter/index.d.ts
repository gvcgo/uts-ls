export * from "./CountStyle"
export * from "./Units"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * A formatter that converts a byte count value into a localized description that is formatted with the appropriate byte modifier (KB, MB, GB and so on).
 */
export class ByteCountFormatter extends Foundation.Formatter{
    /**
     * Converts a byte count into a string without creating an 
 object.
     * @paramLabel fromByteCount
     * @paramLabel countStyle
     */
    static string(fromByteCount: Swift.Int64, countStyle: Foundation.ByteCountFormatter.CountStyle): Swift.String;
    /**
     * Converts a byte count into a string without creating an 
 object.
     * @paramLabel fromByteCount
     */
    string(fromByteCount: Swift.Int64): Swift.String;
    /**
     * Converts a byte count into a string without creating an 
 object.
     * @paramLabel from
     * @paramLabel countStyle
     */
    static string(from: Foundation.Measurement<Foundation.UnitInformationStorage>, countStyle: Foundation.ByteCountFormatter.CountStyle): Swift.String;
    /**
     * Converts a byte count into a string without creating an 
 object.
     * @paramLabel from
     */
    string(from: Foundation.Measurement<Foundation.UnitInformationStorage>): Swift.String;
    /**
     * Converts a byte count into a string without creating an 
 object.
     * @paramLabel for
     */
    string(_for: any): Swift.String;
    /**
     * Specify the units that can be used in the output.
     */
    allowedUnits: Foundation.ByteCountFormatter.Units
    /**
     * Specify the number of bytes to be used for kilobytes.
     */
    countStyle: Foundation.ByteCountFormatter.CountStyle
    /**
     * Determines whether to allow more natural display of some values.
     */
    allowsNonnumericFormatting: Swift.Bool
    /**
     * Determines whether to include the units in the resulting formatted string.
     */
    includesUnit: Swift.Bool
    /**
     * Determines whether to include the count in the resulting formatted string.
     */
    includesCount: Swift.Bool
    /**
     * Determines whether to include the number of bytes after the formatted string.
     */
    includesActualByteCount: Swift.Bool
    /**
     * Determines the display style of the size representation.
     */
    isAdaptive: Swift.Bool
    /**
     * Determines whether to zero pad fraction digits so a consistent number of characters is displayed in a representation.
     */
    zeroPadsFractionDigits: Swift.Bool
    /**
     * Specify the formatting context for the formatted string.
     */
    formattingContext: Foundation.Formatter.Context
    constructor();
}