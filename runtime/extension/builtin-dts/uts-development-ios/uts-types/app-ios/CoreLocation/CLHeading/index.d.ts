import * as ObjectiveC from 'ObjectiveC';
import * as CoreLocation from 'CoreLocation';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * The azimuth (orientation) of the user’s device, relative to true or magnetic north.
 */
export class CLHeading extends ObjectiveC.NSObject{
    /**
     * The heading (measured in degrees) relative to magnetic north. 
     */
    magneticHeading: Swift.Double
    /**
     * The heading (measured in degrees) relative to true north.
     */
    trueHeading: Swift.Double
    /**
     * The maximum deviation (measured in degrees) between the reported heading and the true geomagnetic heading.
     */
    headingAccuracy: Swift.Double
    /**
     * The geomagnetic data (measured in microteslas) for the x-axis.
     */
    x: Swift.Double
    /**
     * The geomagnetic data (measured in microteslas) for the y-axis.
     */
    y: Swift.Double
    /**
     * The geomagnetic data (measured in microteslas) for the z-axis.
     */
    z: Swift.Double
    /**
     * The time at which this heading was determined.
     */
    timestamp: Foundation.Date
    constructor();
}