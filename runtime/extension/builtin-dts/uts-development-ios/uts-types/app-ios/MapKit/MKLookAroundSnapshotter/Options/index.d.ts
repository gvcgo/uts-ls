import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as CoreFoundation from 'CoreFoundation';
import * as MapKit from 'MapKit';

export namespace MKLookAroundSnapshotter{
    /**
     * Values you use to customize LookAround snapshots.
     */
    export class Options extends ObjectiveC.NSObject{
        /**
         * A filter to use to customize what map features are visible in the snapshot.
         */
        pointOfInterestFilter: MapKit.MKPointOfInterestFilter
        /**
         * The requested size of the snapshot image.
         */
        size: CoreFoundation.CGSize
        /**
         * A collection of traits that describes orientation and other characteristics of the snapshot.
         */
        traitCollection: UIKit.UITraitCollection
        constructor();
    }
}