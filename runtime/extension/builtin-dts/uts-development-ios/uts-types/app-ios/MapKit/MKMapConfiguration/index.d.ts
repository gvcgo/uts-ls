export * from "./ElevationStyle"

import * as ObjectiveC from 'ObjectiveC';
import * as MapKit from 'MapKit';

/**
 * An abstract class that represents the shared elements of map configurations.
 */
export class MKMapConfiguration extends ObjectiveC.NSObject{
    /**
     * The value that indicates the map’s elevation style.
     */
    elevationStyle: MapKit.MKMapConfiguration.ElevationStyle
}