import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreMedia from 'CoreMedia';
import * as AVFoundation from 'AVFoundation';

export namespace AVCaptureInput{
    /**
     * An object that represents a stream of data that a capture input provides.
     */
    export class Port extends ObjectiveC.NSObject{
        /**
         * The input object that owns the port.
         */
        input: AVFoundation.AVCaptureInput
        /**
         * The media type of the port.
         */
        mediaType: AVFoundation.AVMediaType
        /**
         * A description of the port format.
         */
        formatDescription: CoreMedia.CMFormatDescription
        /**
         * A Boolean value that indicates whether the port is in an enabled state.
         */
        isEnabled: Swift.Bool
        /**
         * An object that represents the capture device’s clock.
         */
        clock: CoreMedia.CMClock
        /**
         * The device type of the source camera that provides data to the port.
         */
        sourceDeviceType: AVFoundation.AVCaptureDevice.DeviceType
        /**
         * The position of the source device providing input through this port.
         */
        sourceDevicePosition: AVFoundation.AVCaptureDevice.Position
    }
}