import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as Self from 'Self';

/**
 * A type that can convert a given input data type into a representation in an output type.
 */
export interface ParseableFormatStyle<ParseableFormatStyle, Self.Strategy> extends FormatStyle, Hashable, Equatable, Encodable, Decodable{
    parseStrategy: Self.Strategy
    /**
     * @paramLabel code
     */
    /**
     * @paramLabel style
     */
}

export namespace ParseableFormatStyle{
    export var dateTime: Foundation.Date.FormatStyle
    export var url: Foundation.URL.FormatStyle
    export var iso8601: Foundation.Date.ISO8601FormatStyle
    export var number: Foundation.Decimal.FormatStyle
    export var percent: Foundation.Decimal.FormatStyle.Percent
    export function currency<ParseableFormatStyle = Foundation.Decimal.FormatStyle.Currency>(code: Swift.String): ParseableFormatStyle;
    export function name<ParseableFormatStyle = Foundation.PersonNameComponents.FormatStyle>(style: Foundation.PersonNameComponents.FormatStyle.Style): ParseableFormatStyle;
}