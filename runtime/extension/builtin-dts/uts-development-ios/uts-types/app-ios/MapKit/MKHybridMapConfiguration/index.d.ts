import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MapKit from 'MapKit';

/**
 * The class that represents a satellite image of the area with road and road name information layered on top.
 */
export class MKHybridMapConfiguration extends MapKit.MKMapConfiguration{
    /**
     * Creates a new hybrid map configuration with the specified elevation style.
     */
    constructor();
    /**
     * Creates a new hybrid map configuration with the specified elevation style.
     * @paramLabel elevationStyle
     */
    constructor(elevationStyle: MapKit.MKMapConfiguration.ElevationStyle);
    /**
     * The filter the framework uses to determine the points of interest to show on the map.
     */
    pointOfInterestFilter: MapKit.MKPointOfInterestFilter
    /**
     * A Boolean value that indicates whether the maps shows traffic conditions.
     */
    showsTraffic: Swift.Bool
}