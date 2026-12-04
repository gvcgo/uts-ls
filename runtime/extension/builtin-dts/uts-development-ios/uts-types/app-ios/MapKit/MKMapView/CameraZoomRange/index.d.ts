import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MapKit from 'MapKit';

export namespace MKMapView{
    /**
     * A camera zoom range that limits the distances to which the user can zoom.
     */
    export class CameraZoomRange extends ObjectiveC.NSObject{
        /**
         * Create a camera zoom range by specifying the maximum distance from your map view’s center coordinate, measured in meters.
         * @paramLabel minCenterCoordinateDistance
         * @paramLabel maxCenterCoordinateDistance
         */
        constructor(minCenterCoordinateDistance: Swift.Double, maxCenterCoordinateDistance: Swift.Double);
        /**
         * Create a camera zoom range by specifying the maximum distance from your map view’s center coordinate, measured in meters.
         * @paramLabel minCenterCoordinateDistance
         */
        constructor(minCenterCoordinateDistance: Swift.Double);
        /**
         * Create a camera zoom range by specifying the maximum distance from your map view’s center coordinate, measured in meters.
         * @paramLabel maxCenterCoordinateDistance
         */
        constructor(maxCenterCoordinateDistance: Swift.Double);
        /**
         * The minimum distance of the camera to the center of the map, measured in meters.
         */
        minCenterCoordinateDistance: Swift.Double
        /**
         * The maximum distance of the camera to the center of the map, measured in meters.
         */
        maxCenterCoordinateDistance: Swift.Double
        /**
         * Create a camera zoom range by specifying the maximum distance from your map view’s center coordinate, measured in meters.
         */
        constructor();
    }
}