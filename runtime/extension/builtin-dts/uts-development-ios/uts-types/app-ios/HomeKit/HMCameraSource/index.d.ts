import * as ObjectiveC from 'ObjectiveC';
import * as HomeKit from 'HomeKit';
import * as Swift from 'Swift';

/**
 * An abstract class for a camera’s data source.
 */
export class HMCameraSource extends ObjectiveC.NSObject{
    /**
     * The aspect ratio of the camera.
     */
    aspectRatio: Swift.Double
    constructor();
}