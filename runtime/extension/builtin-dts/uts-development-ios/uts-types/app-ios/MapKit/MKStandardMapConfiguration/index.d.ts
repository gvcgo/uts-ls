export * from "./EmphasisStyle"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MapKit from 'MapKit';

/**
 * The class that represents the default map presentation, which is a street map that shows the position of all roads and some road names.
 */
export class MKStandardMapConfiguration extends MapKit.MKMapConfiguration{
    /**
     * Creates a new standard map configuration.
     */
    constructor();
    /**
     * Creates a new standard map configuration.
     * @paramLabel elevationStyle
     */
    constructor(elevationStyle: MapKit.MKMapConfiguration.ElevationStyle);
    /**
     * Creates a new standard map configuration.
     * @paramLabel elevationStyle
     * @paramLabel emphasisStyle
     */
    constructor(elevationStyle: MapKit.MKMapConfiguration.ElevationStyle, emphasisStyle: MapKit.MKStandardMapConfiguration.EmphasisStyle);
    /**
     * Creates a new standard map configuration.
     * @paramLabel emphasisStyle
     */
    constructor(emphasisStyle: MapKit.MKStandardMapConfiguration.EmphasisStyle);
    /**
     * The value that indicates how the framework emphasizes map features.
     */
    emphasisStyle: MapKit.MKStandardMapConfiguration.EmphasisStyle
    /**
     * The filter used to determine the points of interest shown on the map.
     */
    pointOfInterestFilter: MapKit.MKPointOfInterestFilter
    /**
     * A Boolean value that controls whether the map displays traffic conditions.
     */
    showsTraffic: Swift.Bool
}