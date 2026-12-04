import * as ObjectiveC from 'ObjectiveC';
import * as MapKit from 'MapKit';

/**
 * The class that represents an imagery based map presentation, such as one using satellite imagery.
 */
export class MKImageryMapConfiguration extends MapKit.MKMapConfiguration{
    /**
     * Creates a new imagery based map configuration with the specified elevation style.
     */
    constructor();
    /**
     * Creates a new imagery based map configuration with the specified elevation style.
     * @paramLabel elevationStyle
     */
    constructor(elevationStyle: MapKit.MKMapConfiguration.ElevationStyle);
}