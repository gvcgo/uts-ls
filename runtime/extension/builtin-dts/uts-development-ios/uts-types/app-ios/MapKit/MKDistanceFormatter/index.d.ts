export * from "./DistanceUnitStyle"
export * from "./Units"

import * as ObjectiveC from 'ObjectiveC';
import * as MapKit from 'MapKit';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * A utility object that converts between a geographic distance and a string-based expression of that distance.
 */
export class MKDistanceFormatter extends Foundation.Formatter{
    /**
     * Creates a string representation of the specified distance.
     * @paramLabel fromDistance
     */
    string(fromDistance: Swift.Double): Swift.String;
    /**
     * Returns the distance value parsed from the specified string.
     * @paramLabel from
     */
    distance(from: Swift.String): Swift.Double;
    /**
     * The locale to use when formatting strings.
     */
    locale: Foundation.Locale
    /**
     * The measuring system — imperial or metric — to use for units.
     */
    units: MapKit.MKDistanceFormatter.Units
    /**
     * The preferred style for units.
     */
    unitStyle: MapKit.MKDistanceFormatter.DistanceUnitStyle
    constructor();
}