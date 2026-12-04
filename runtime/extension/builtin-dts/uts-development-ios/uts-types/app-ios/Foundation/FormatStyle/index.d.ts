import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as Self from 'Self';

export interface FormatStyle<FormatStyle> extends Hashable, Equatable, Encodable, Decodable{
    /**
     * @paramLabel _
     */
    format<FormatStyle>(param1: Self.FormatInput): Self.FormatOutput;
    /**
     * @paramLabel _
     */
    locale<FormatStyle>(param1: Foundation.Locale): FormatStyle;
    /**
     * @paramLabel pattern
     */
    /**
     * @paramLabel _
     * @paramLabel locale
     * @paramLabel timeZone
     * @paramLabel calendar
     */
    /**
     * @paramLabel _
     */
    locale<FormatStyle>(param1: Foundation.Locale): FormatStyle;
    /**
     * @paramLabel code
     */
    /**
     * @paramLabel width
     * @paramLabel usage
     * @paramLabel numberFormatStyle
     */
    /**
     * @paramLabel width
     * @paramLabel usage
     * @paramLabel hidesScaleName
     * @paramLabel numberFormatStyle
     */
    /**
     * @paramLabel style
     * @paramLabel allowedUnits
     * @paramLabel spellsOutZero
     * @paramLabel includesActualByteCount
     */
    /**
     * @paramLabel presentation
     * @paramLabel unitsStyle
     */
    /**
     * @paramLabel code
     */
    /**
     * @paramLabel style
     * @paramLabel allowedUnits
     * @paramLabel spellsOutZero
     * @paramLabel includesActualByteCount
     */
    /**
     * @paramLabel code
     */
    /**
     * @paramLabel memberStyle
     * @paramLabel type
     * @paramLabel width
     */
    /**
     * @paramLabel type
     * @paramLabel width
     */
    /**
     * @paramLabel allowed
     * @paramLabel width
     * @paramLabel maximumUnitCount
     * @paramLabel zeroValueUnits
     * @paramLabel valueLength
     * @paramLabel fractionalPart
     */
    /**
     * @paramLabel allowed
     * @paramLabel width
     * @paramLabel maximumUnitCount
     * @paramLabel zeroValueUnits
     * @paramLabel valueLengthLimits
     * @paramLabel fractionalPart
     */
    /**
     * @paramLabel style
     */
    /**
     * @paramLabel style
     * @paramLabel fields
     */
}

export namespace FormatStyle{
    export function time<FormatStyle = Swift.Duration.TimeFormatStyle>(pattern: Swift.Duration.TimeFormatStyle.Pattern): FormatStyle;
    export var dateTime: Foundation.Date.FormatStyle
    export var interval: Foundation.Date.IntervalFormatStyle
    export function verbatim<FormatStyle = Foundation.Date.VerbatimFormatStyle>(param1: Foundation.Date.FormatString, locale: Foundation.Locale, timeZone: Foundation.TimeZone, calendar: Foundation.Calendar): Foundation.Date.VerbatimFormatStyle;
    export var number: Foundation.FloatingPointFormatStyle<Swift.Double>
    export var number: Foundation.FloatingPointFormatStyle<Swift.Float>
    export var percent: Foundation.FloatingPointFormatStyle
    export var percent: Foundation.FloatingPointFormatStyle
    export function currency<FormatStyle = Foundation.FloatingPointFormatStyle<Value>.Currency, Value>(code: Swift.String): FormatStyle;
    export var number: Foundation.FloatingPointFormatStyle<Swift.Float16>
    export var percent: Foundation.FloatingPointFormatStyle
    export var url: Foundation.URL.FormatStyle
    export function measurement<FormatStyle = Foundation.Measurement<UnitType>.FormatStyle, UnitType>(width: Foundation.Measurement, usage: Foundation.MeasurementFormatUnitUsage<UnitType>, numberFormatStyle: Foundation.FloatingPointFormatStyle<Swift.Double>): FormatStyle;
    export function measurement<FormatStyle = Foundation.Measurement<Foundation.UnitTemperature>.FormatStyle>(width: Foundation.Measurement, usage: Foundation.MeasurementFormatUnitUsage<Foundation.UnitTemperature>, hidesScaleName: Swift.Bool, numberFormatStyle: Foundation.FloatingPointFormatStyle<Swift.Double>): FormatStyle;
    export function byteCount<FormatStyle = Foundation.Measurement<Foundation.UnitInformationStorage>.FormatStyle.ByteCount>(style: Foundation.ByteCountFormatStyle.Style, allowedUnits: Foundation.ByteCountFormatStyle.Units, spellsOutZero: Swift.Bool, includesActualByteCount: Swift.Bool): FormatStyle;
    export function relative<FormatStyle = Foundation.Date.RelativeFormatStyle>(presentation: Foundation.Date.RelativeFormatStyle.Presentation, unitsStyle: Foundation.Date.RelativeFormatStyle.UnitsStyle): FormatStyle;
    export var iso8601: Foundation.Date.ISO8601FormatStyle
    export var number: Foundation.IntegerFormatStyle<Swift.Int>
    export var number: Foundation.IntegerFormatStyle<Swift.Int16>
    export var number: Foundation.IntegerFormatStyle<Swift.Int32>
    export var number: Foundation.IntegerFormatStyle<Swift.Int64>
    export var number: Foundation.IntegerFormatStyle<Swift.Int8>
    export var number: Foundation.IntegerFormatStyle<Swift.UInt>
    export var number: Foundation.IntegerFormatStyle<Swift.UInt16>
    export var number: Foundation.IntegerFormatStyle<Swift.UInt32>
    export var number: Foundation.IntegerFormatStyle<Swift.UInt64>
    export var number: Foundation.IntegerFormatStyle<Swift.UInt8>
    export var percent: Foundation.IntegerFormatStyle
    export var percent: Foundation.IntegerFormatStyle
    export var percent: Foundation.IntegerFormatStyle
    export var percent: Foundation.IntegerFormatStyle
    export var percent: Foundation.IntegerFormatStyle
    export var percent: Foundation.IntegerFormatStyle
    export var percent: Foundation.IntegerFormatStyle
    export var percent: Foundation.IntegerFormatStyle
    export var percent: Foundation.IntegerFormatStyle
    export var percent: Foundation.IntegerFormatStyle
    export function currency<FormatStyle = Foundation.IntegerFormatStyle<V>.Currency, V>(code: Swift.String): FormatStyle;
    export function byteCount<FormatStyle = Foundation.ByteCountFormatStyle>(style: Foundation.ByteCountFormatStyle.Style, allowedUnits: Foundation.ByteCountFormatStyle.Units, spellsOutZero: Swift.Bool, includesActualByteCount: Swift.Bool): FormatStyle;
    export var number: Foundation.Decimal.FormatStyle
    export var percent: Foundation.Decimal.FormatStyle.Percent
    export function currency<FormatStyle = Foundation.Decimal.FormatStyle.Currency>(code: Swift.String): FormatStyle;
    export function list<FormatStyle = Foundation.ListFormatStyle<MemberStyle, MemberStyle, Base>(memberStyle: MemberStyle, type: Foundation.ListFormatStyle, width: Foundation.ListFormatStyle): FormatStyle;
    export function list<FormatStyle = Foundation.ListFormatStyle<Foundation.StringStyle, Base>(type: Foundation.ListFormatStyle, width: Foundation.ListFormatStyle): FormatStyle;
    export function units<FormatStyle = Swift.Duration.UnitsFormatStyle>(allowed: Swift.Set<Swift.Duration.UnitsFormatStyle.Unit>, width: Swift.Duration.UnitsFormatStyle.UnitWidth, maximumUnitCount: Swift.Int, zeroValueUnits: Swift.Duration.UnitsFormatStyle.ZeroValueUnitsDisplayStrategy, valueLength: Swift.Int, fractionalPart: Swift.Duration.UnitsFormatStyle.FractionalPartDisplayStrategy): FormatStyle;
    export function units<FormatStyle = Swift.Duration.UnitsFormatStyle, ValueRange>(allowed: Swift.Set<Swift.Duration.UnitsFormatStyle.Unit>, width: Swift.Duration.UnitsFormatStyle.UnitWidth, maximumUnitCount: Swift.Int, zeroValueUnits: Swift.Duration.UnitsFormatStyle.ZeroValueUnitsDisplayStrategy, valueLengthLimits: ValueRange, fractionalPart: Swift.Duration.UnitsFormatStyle.FractionalPartDisplayStrategy): FormatStyle;
    export function name<FormatStyle = Foundation.PersonNameComponents.FormatStyle>(style: Foundation.PersonNameComponents.FormatStyle.Style): FormatStyle;
    export function components<FormatStyle = Foundation.Date.ComponentsFormatStyle>(style: Foundation.Date.ComponentsFormatStyle.Style, fields: Swift.Set<Foundation.Date.ComponentsFormatStyle.Field>): FormatStyle;
    export var timeDuration: Foundation.Date.ComponentsFormatStyle
}