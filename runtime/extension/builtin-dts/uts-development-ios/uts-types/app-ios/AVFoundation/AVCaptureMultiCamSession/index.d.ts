import * as ObjectiveC from 'ObjectiveC';
import * as AVFoundation from 'AVFoundation';
import * as Swift from 'Swift';

/**
 * A capture session that supports simultaneous capture from multiple inputs of the same media type.
 */
export class AVCaptureMultiCamSession extends AVFoundation.AVCaptureSession{
    /**
     * A Boolean value that indicates whether this device supports multi-camera sessions.
     */
    static isMultiCamSupported: Swift.Bool
    /**
     * A value that indicates the percentage of the session’s available hardware budget currently in use.
     */
    hardwareCost: Swift.Float
    /**
     * A value that indicates the system pressure cost of the current session configuration.
     */
    systemPressureCost: Swift.Float
    constructor();
}