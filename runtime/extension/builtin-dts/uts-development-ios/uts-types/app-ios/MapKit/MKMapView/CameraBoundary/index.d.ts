import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as MapKit from 'MapKit';

export namespace MKMapView{
    /**
     * A boundary of an area within which the map's center must remain.
     */
    export class CameraBoundary extends ObjectiveC.NSObject{
        /**
         * Create a camera boundary using the provided map rectangle.
         * @paramLabel mapRect
         */
        constructor(mapRect: MapKit.MKMapRect);
        /**
         * Create a camera boundary using the provided map rectangle.
         * @paramLabel coordinateRegion
         */
        constructor(coordinateRegion: MapKit.MKCoordinateRegion);
        /**
         * Create a camera boundary using the provided map rectangle.
         * @paramLabel coder
         */
        constructor(coder: Foundation.NSCoder);
        /**
         * The map rectangle that describes the camera boundary.
         */
        mapRect: MapKit.MKMapRect
        /**
         * The coordinate region that describes the camera boundary.
         */
        region: MapKit.MKCoordinateRegion
        /**
         * Create a camera boundary using the provided map rectangle.
         */
        constructor();
    }
}