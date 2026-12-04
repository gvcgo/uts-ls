export * from "./Port"

import * as ObjectiveC from 'ObjectiveC';
import * as AVFoundation from 'AVFoundation';

/**
 * An abstract superclass for objects that provide input data to a capture session.
 */
export class AVCaptureInput extends ObjectiveC.NSObject{
    /**
     * The ports available on a capture input.
     */
    ports: AVFoundation.AVCaptureInput.Port[]
}