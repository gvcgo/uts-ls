import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace MeasurementFormatter{
    /**
     * Measurement formatter options.
     */
    export class UnitOptions{
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        static providedUnit: Foundation.MeasurementFormatter.UnitOptions
        static naturalScale: Foundation.MeasurementFormatter.UnitOptions
        static temperatureWithoutUnit: Foundation.MeasurementFormatter.UnitOptions
    }
}