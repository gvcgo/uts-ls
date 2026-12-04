import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

export namespace AVCaptureDevice{
    /**
     * An object that finds capture devices that match specific search criteria.
     */
    export class DiscoverySession extends ObjectiveC.NSObject{
        /**
         * Creates a discovery session that finds devices that match the specified criteria.
         * @paramLabel deviceTypes
         * @paramLabel mediaType
         * @paramLabel position
         */
        constructor(deviceTypes: AVFoundation.AVCaptureDevice.DeviceType[], mediaType: AVFoundation.AVMediaType, position: AVFoundation.AVCaptureDevice.Position);
        /**
         * A list of devices that match the search criteria of the discovery session.
         */
        devices: AVFoundation.AVCaptureDevice[]
        /**
         * Sets of capture devices that you can use simultaneously in a multi-camera session.
         */
        supportedMultiCamDeviceSets: Swift.Set<AVFoundation.AVCaptureDevice>[]
    }
}