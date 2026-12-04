import * as F from 'F';
import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

export namespace LocalizedStringKey{
    /**
     * Represents the contents of a string literal with interpolations
 
while it’s being built, for use in creating a localized string key.
     */
    export class StringInterpolation{
        /**
         * Creates an empty instance ready to be filled with string literal content.
         * @paramLabel literalCapacity
         * @paramLabel interpolationCount
         */
        constructor(literalCapacity: Swift.Int, interpolationCount: Swift.Int);
        /**
         * Appends a literal string.
         * @paramLabel _
         */
        appendLiteral(param1: Swift.String): void;
        /**
         * Appends a timer interval to a string interpolation.
         * @paramLabel _
         */
        appendInterpolation(param1: Swift.String): void;
        /**
         * Appends a timer interval to a string interpolation.
         * @paramLabel _
         * @paramLabel formatter
         */
        appendInterpolation<Subject>(param1: Subject, formatter: Foundation.Formatter): void;
        /**
         * Appends a timer interval to a string interpolation.
         * @paramLabel _
         * @paramLabel formatter
         */
        appendInterpolation<Subject>(param1: Subject, formatter: Foundation.Formatter): void;
        /**
         * Appends a timer interval to a string interpolation.
         * @paramLabel _
         * @paramLabel format
         */
        appendInterpolation<F, F.FormatInput>(param1: F.FormatInput, format: F): void;
        /**
         * Appends a timer interval to a string interpolation.
         * @paramLabel _
         */
        appendInterpolation<T>(param1: T): void;
        /**
         * Appends a timer interval to a string interpolation.
         * @paramLabel _
         * @paramLabel specifier
         */
        appendInterpolation<T>(param1: T, specifier: Swift.String): void;
        /**
         * Appends a timer interval to a string interpolation.
         * @paramLabel _
         */
        appendInterpolation(param1: SwiftUI.Text): void;
        /**
         * Appends a timer interval to a string interpolation.
         * @paramLabel _
         */
        appendInterpolation(param1: Foundation.AttributedString): void;
        /**
         * Appends a timer interval to a string interpolation.
         * @paramLabel _
         */
        appendInterpolation(param1: SwiftUI.Image): void;
        /**
         * Appends a timer interval to a string interpolation.
         * @paramLabel _
         * @paramLabel style
         */
        appendInterpolation(param1: Foundation.Date, style: SwiftUI.Text.DateStyle): void;
        /**
         * Appends a timer interval to a string interpolation.
         * @paramLabel _
         */
        appendInterpolation(param1: Swift.ClosedRange<Foundation.Date>): void;
        /**
         * Appends a timer interval to a string interpolation.
         * @paramLabel _
         */
        appendInterpolation(param1: Foundation.DateInterval): void;
        /**
         * Appends a timer interval to a string interpolation.
         * @paramLabel timerInterval
         * @paramLabel pauseTime
         * @paramLabel countsDown
         * @paramLabel showsHours
         */
        appendInterpolation(timerInterval: Swift.ClosedRange<Foundation.Date>, pauseTime: Foundation.Date, countsDown: Swift.Bool, showsHours: Swift.Bool): void;
        /**
         * Appends a timer interval to a string interpolation.
         * @paramLabel _
         */
        appendInterpolation(param1: Foundation.LocalizedStringResource): void;
    }
}