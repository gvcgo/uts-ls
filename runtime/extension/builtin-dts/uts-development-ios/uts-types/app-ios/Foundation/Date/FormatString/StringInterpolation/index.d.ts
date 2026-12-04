import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace Date{
    export namespace FormatString{
        export class StringInterpolation{
            /**
             * @paramLabel literalCapacity
             * @paramLabel interpolationCount
             */
            constructor(literalCapacity: Swift.Int, interpolationCount: Swift.Int);
            /**
             * @paramLabel _
             */
            appendLiteral(param1: Swift.String): void;
            /**
             * @paramLabel era
             */
            appendInterpolation(era: Foundation.Date.FormatStyle.Symbol.Era): void;
            /**
             * @paramLabel year
             */
            appendInterpolation(year: Foundation.Date.FormatStyle.Symbol.Year): void;
            /**
             * @paramLabel yearForWeekOfYear
             */
            appendInterpolation(yearForWeekOfYear: Foundation.Date.FormatStyle.Symbol.YearForWeekOfYear): void;
            /**
             * @paramLabel cyclicYear
             */
            appendInterpolation(cyclicYear: Foundation.Date.FormatStyle.Symbol.CyclicYear): void;
            /**
             * @paramLabel quarter
             */
            appendInterpolation(quarter: Foundation.Date.FormatStyle.Symbol.Quarter): void;
            /**
             * @paramLabel standaloneQuarter
             */
            appendInterpolation(standaloneQuarter: Foundation.Date.FormatStyle.Symbol.StandaloneQuarter): void;
            /**
             * @paramLabel month
             */
            appendInterpolation(month: Foundation.Date.FormatStyle.Symbol.Month): void;
            /**
             * @paramLabel standaloneMonth
             */
            appendInterpolation(standaloneMonth: Foundation.Date.FormatStyle.Symbol.StandaloneMonth): void;
            /**
             * @paramLabel week
             */
            appendInterpolation(week: Foundation.Date.FormatStyle.Symbol.Week): void;
            /**
             * @paramLabel day
             */
            appendInterpolation(day: Foundation.Date.FormatStyle.Symbol.Day): void;
            /**
             * @paramLabel dayOfYear
             */
            appendInterpolation(dayOfYear: Foundation.Date.FormatStyle.Symbol.DayOfYear): void;
            /**
             * @paramLabel weekday
             */
            appendInterpolation(weekday: Foundation.Date.FormatStyle.Symbol.Weekday): void;
            /**
             * @paramLabel standaloneWeekday
             */
            appendInterpolation(standaloneWeekday: Foundation.Date.FormatStyle.Symbol.StandaloneWeekday): void;
            /**
             * @paramLabel dayPeriod
             */
            appendInterpolation(dayPeriod: Foundation.Date.FormatStyle.Symbol.DayPeriod): void;
            /**
             * @paramLabel hour
             */
            appendInterpolation(hour: Foundation.Date.FormatStyle.Symbol.VerbatimHour): void;
            /**
             * @paramLabel minute
             */
            appendInterpolation(minute: Foundation.Date.FormatStyle.Symbol.Minute): void;
            /**
             * @paramLabel second
             */
            appendInterpolation(second: Foundation.Date.FormatStyle.Symbol.Second): void;
            /**
             * @paramLabel secondFraction
             */
            appendInterpolation(secondFraction: Foundation.Date.FormatStyle.Symbol.SecondFraction): void;
            /**
             * @paramLabel timeZone
             */
            appendInterpolation(timeZone: Foundation.Date.FormatStyle.Symbol.TimeZone): void;
        }
    }
}