export * from "./RoundingMode"
export * from "./PadPosition"
export * from "./Style"
export * from "./Behavior"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A formatter that converts between numeric values and their textual representations.
 */
export class NumberFormatter extends Foundation.Formatter{
    /**
     * The capitalization formatting context used when formatting a number.
     */
    formattingContext: Foundation.Formatter.Context
    /**
     * Returns by reference a cell-content object after creating it from a range of characters in a given string.
     * @paramLabel _
     * @paramLabel for
     * @paramLabel range
     */
    getObjectValue(param1: Swift.AutoreleasingUnsafeMutablePointer, _for: Swift.String, range: Swift.UnsafeMutablePointer<Foundation._NSRange>): void;
    /**
     * Returns a string containing the formatted value of the provided number object.
     * @paramLabel from
     */
    string(from: Foundation.NSNumber): Swift.String;
    /**
     * Returns an 
 object created by parsing a given string.
     * @paramLabel from
     */
    number(from: Swift.String): Foundation.NSNumber;
    /**
     * Returns a localized number string with the specified style.
     * @paramLabel from
     * @paramLabel number
     */
    static localizedString(from: Foundation.NSNumber, _number: Foundation.NumberFormatter.Style): Swift.String;
    /**
     * Returns an 
 constant that indicates default formatter behavior for new instances of 
.
     */
    static defaultFormatterBehavior(): Foundation.NumberFormatter.Behavior;
    /**
     * Sets the default formatter behavior for new instances of 
 .
     * @paramLabel _
     */
    static setDefaultFormatterBehavior(param1: Foundation.NumberFormatter.Behavior): void;
    /**
     * The number style used by the receiver.
     */
    numberStyle: Foundation.NumberFormatter.Style
    /**
     * The locale of the receiver.
     */
    locale: Foundation.Locale
    /**
     * Determines whether the receiver creates instances of 
 when it converts strings to number objects.
     */
    generatesDecimalNumbers: Swift.Bool
    /**
     * The formatter behavior of the receiver.
     */
    formatterBehavior: Foundation.NumberFormatter.Behavior
    /**
     * The format the receiver uses to display negative values.
     */
    negativeFormat: Swift.String
    /**
     * The text attributes to be used in displaying negative values.
     */
    textAttributesForNegativeValues: 
    /**
     * The format the receiver uses to display positive values.
     */
    positiveFormat: Swift.String
    /**
     * The text attributes to be used in displaying positive values.
     */
    textAttributesForPositiveValues: 
    /**
     * Determines whether the receiver allows as input floating-point values (that is, values that include the period character [
]).
     */
    allowsFloats: Swift.Bool
    /**
     * The character the receiver uses as a decimal separator.
     */
    decimalSeparator: Swift.String
    /**
     * Determines whether the receiver always shows the decimal separator, even for integer numbers.
     */
    alwaysShowsDecimalSeparator: Swift.Bool
    /**
     * The string used by the receiver as a currency decimal separator.
     */
    currencyDecimalSeparator: Swift.String
    /**
     * Determines whether the receiver displays the group separator.
     */
    usesGroupingSeparator: Swift.Bool
    /**
     * The string used by the receiver for a grouping separator.
     */
    groupingSeparator: Swift.String
    /**
     * The string used to represent a zero value.
     */
    zeroSymbol: Swift.String
    /**
     * The text attributes used to display a zero value.
     */
    textAttributesForZero: 
    /**
     * The string used to represent a 
 value.
     */
    nilSymbol: Swift.String
    /**
     * The text attributes used to display the 
 symbol.
     */
    textAttributesForNil: 
    /**
     * The string used to represent a NaN (“not a number”) value.
     */
    notANumberSymbol: Swift.String
    /**
     * The text attributes used to display the NaN (“not a number”) string.
     */
    textAttributesForNotANumber: 
    /**
     * The string used to represent a positive infinity symbol. 
     */
    positiveInfinitySymbol: Swift.String
    /**
     * The text attributes used to display the positive infinity symbol.
     */
    textAttributesForPositiveInfinity: 
    /**
     * The string used to represent a negative infinity symbol.
     */
    negativeInfinitySymbol: Swift.String
    /**
     * The text attributes used to display the negative infinity symbol.
     */
    textAttributesForNegativeInfinity: 
    /**
     * The string the receiver uses as the prefix for positive values.
     */
    positivePrefix: Swift.String
    /**
     * The string the receiver uses as the suffix for positive values.
     */
    positiveSuffix: Swift.String
    /**
     * The string the receiver uses as a prefix for negative values.
     */
    negativePrefix: Swift.String
    /**
     * The string the receiver uses as a suffix for negative values.
     */
    negativeSuffix: Swift.String
    /**
     * The receiver’s currency code.
     */
    currencyCode: Swift.String
    /**
     * The string used by the receiver as a local currency symbol.
     */
    currencySymbol: Swift.String
    /**
     * The international currency symbol used by the receiver.
     */
    internationalCurrencySymbol: Swift.String
    /**
     * The string used to represent a percent symbol.
     */
    percentSymbol: Swift.String
    /**
     * The string used to represent a per-mill (per-thousand) symbol.
     */
    perMillSymbol: Swift.String
    /**
     * The string used to represent a minus sign.
     */
    minusSign: Swift.String
    /**
     * The string used to represent a plus sign.
     */
    plusSign: Swift.String
    /**
     * The string used to represent an exponent symbol.
     */
    exponentSymbol: Swift.String
    /**
     * The grouping size of the receiver.
     */
    groupingSize: Swift.Int
    /**
     * The secondary grouping size of the receiver.
     */
    secondaryGroupingSize: Swift.Int
    /**
     * The multiplier of the receiver.
     */
    multiplier: Foundation.NSNumber
    /**
     * The format width used by the receiver.
     */
    formatWidth: Swift.Int
    /**
     * The string that the receiver uses to pad numbers in the formatted string representation.
     */
    paddingCharacter: Swift.String
    /**
     * The padding position used by the receiver.
     */
    paddingPosition: Foundation.NumberFormatter.PadPosition
    /**
     * The rounding mode used by the receiver.
     */
    roundingMode: Foundation.NumberFormatter.RoundingMode
    /**
     * The rounding increment used by the receiver.
     */
    roundingIncrement: Foundation.NSNumber
    /**
     * The minimum number of digits before the decimal separator.
     */
    minimumIntegerDigits: Swift.Int
    /**
     * The maximum number of digits before the decimal separator.
     */
    maximumIntegerDigits: Swift.Int
    /**
     * The minimum number of digits after the decimal separator.
     */
    minimumFractionDigits: Swift.Int
    /**
     * The maximum number of digits after the decimal separator.
     */
    maximumFractionDigits: Swift.Int
    /**
     * The lowest number allowed as input by the receiver.
     */
    minimum: Foundation.NSNumber
    /**
     * The highest number allowed as input by the receiver.
     */
    maximum: Foundation.NSNumber
    /**
     * The currency grouping separator for the receiver.
     */
    currencyGroupingSeparator: Swift.String
    /**
     * Determines whether the receiver will use heuristics to guess at the number which is intended by a string.
     */
    isLenient: Swift.Bool
    /**
     * A Boolean value indicating whether the formatter uses minimum and maximum significant digits when formatting numbers.
     */
    usesSignificantDigits: Swift.Bool
    /**
     * The minimum number of significant digits for the number formatter.
     */
    minimumSignificantDigits: Swift.Int
    /**
     * The maximum number of significant digits for the number formatter.
     */
    maximumSignificantDigits: Swift.Int
    /**
     * Determines whether partial string validation is enabled for the receiver.
     */
    isPartialStringValidationEnabled: Swift.Bool
    constructor();
}