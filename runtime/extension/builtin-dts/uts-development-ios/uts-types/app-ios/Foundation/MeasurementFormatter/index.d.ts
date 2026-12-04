export * from "./UnitOptions"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A formatter that provides localized representations of units and measurements.
 */
export class MeasurementFormatter extends Foundation.Formatter{
    /**
     * The options for how the unit is formatted.
     */
    unitOptions: Foundation.MeasurementFormatter.UnitOptions
    /**
     * The unit style.
     */
    unitStyle: Foundation.Formatter.UnitStyle
    /**
     * The locale of the formatter.
     */
    locale: Foundation.Locale
    /**
     * The number formatter used to format the quantity of a measurement.
     */
    numberFormatter: Foundation.NumberFormatter
    /**
     * Creates and returns a localized string representation of the provided unit of measure.
     * @paramLabel from
     */
    string(from: Foundation.Measurement<Foundation.Unit>): Swift.String;
    /**
     * Creates and returns a localized string representation of the provided unit of measure.
     * @paramLabel from
     */
    string(from: Foundation.Unit): Swift.String;
    constructor();
    /**
     * Creates and returns a localized string representation of the provided unit of measure.
     * @paramLabel from
     */
    string<UnitType>(from: Foundation.Measurement<UnitType>): Swift.String;
}