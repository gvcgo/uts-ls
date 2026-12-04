import * as ObjectiveC from 'ObjectiveC';
import * as MapKit from 'MapKit';
import * as UIKit from 'UIKit';

export namespace MKLookAroundSnapshotter{
    /**
     * An object that contains a snapshot image.
     */
    export class Snapshot extends ObjectiveC.NSObject{
        /**
         * The image returned by the snapshot request.
         */
        image: UIKit.UIImage
        constructor();
    }
}