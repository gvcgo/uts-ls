import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as CoreGraphics from 'CoreGraphics';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as MapKit from 'MapKit';

export namespace MKMapSnapshotter{
    /**
     * The options the snapshotter initializer uses to create a snapshotter to capture map-based imagery. 
     */
    export class Options extends ObjectiveC.NSObject{
        /**
         * The camera to use when taking the map snapshot.
         */
        camera: MapKit.MKMapCamera
        /**
         * The map rect that you want to capture.
         */
        mapRect: MapKit.MKMapRect
        /**
         * The area of the map that you want to capture.
         */
        region: MapKit.MKCoordinateRegion
        /**
         * The map’s visual style.
         */
        mapType: MapKit.MKMapType
        /**
         * The filter used to determine the points of interest shown in the snapshot.
         */
        pointOfInterestFilter: MapKit.MKPointOfInterestFilter
        /**
         * A Boolean indicating whether the map displays point-of-interest information.
         */
        showsPointsOfInterest: Swift.Bool
        /**
         * A Boolean indicating whether the map displays extruded building information.
         */
        showsBuildings: Swift.Bool
        /**
         * The size of the image that you want to create.
         */
        size: CoreFoundation.CGSize
        /**
         * The scale factor to use when creating the image.
         */
        scale: CoreGraphics.CGFloat
        /**
         * Traits that determine the appearance of the map snapshot.
         */
        traitCollection: UIKit.UITraitCollection
        constructor();
    }
}