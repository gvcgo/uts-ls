import * as ObjectiveC from 'ObjectiveC';
import * as CoreMedia from 'CoreMedia';
import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * An object that provides media input from a capture device to a capture session.
 */
export class AVCaptureDeviceInput extends AVFoundation.AVCaptureInput{
    /**
     * Creates an input for the specified capture device.
     * @paramLabel device
     */
    constructor(device: AVFoundation.AVCaptureDevice);
    /**
     * A capture device associated with this input.
     */
    device: AVFoundation.AVCaptureDevice
    /**
     * A Boolean value that indicates whether the input enables unified auto-exposure defaults.
     */
    unifiedAutoExposureDefaultsEnabled: Swift.Bool
    /**
     * Retrieves a virtual device’s constituent device ports for use in a multi-camera session.
     * @paramLabel for
     * @paramLabel sourceDeviceType
     * @paramLabel sourceDevicePosition
     */
    ports(_for: AVFoundation.AVMediaType, sourceDeviceType: AVFoundation.AVCaptureDevice.DeviceType, sourceDevicePosition: AVFoundation.AVCaptureDevice.Position): AVFoundation.AVCaptureInput.Port[];
    /**
     * A time value that acts as a modifier to a capture device’s active video minimum frame duration.
     */
    videoMinFrameDurationOverride: CoreMedia.CMTime
}