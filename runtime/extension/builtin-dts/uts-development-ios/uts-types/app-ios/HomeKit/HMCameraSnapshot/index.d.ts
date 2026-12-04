import * as ObjectiveC from 'ObjectiveC';
import * as HomeKit from 'HomeKit';
import * as Foundation from 'Foundation';

/**
 * An object that represents a snapshot taken from a camera.
 */
export class HMCameraSnapshot extends HomeKit.HMCameraSource{
    /**
     * Date and time at which the snapshot was requested.
     */
    captureDate: Foundation.Date
    constructor();
}