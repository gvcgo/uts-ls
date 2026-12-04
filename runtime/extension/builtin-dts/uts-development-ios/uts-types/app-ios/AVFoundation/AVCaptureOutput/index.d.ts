export * from "./DataDroppedReason"

import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as AVFoundation from 'AVFoundation';

/**
 * An abstract superclass for objects that provide media output destinations for a capture session.
 */
export class AVCaptureOutput extends ObjectiveC.NSObject{
    /**
     * The capture output object’s connections.
     */
    connections: AVFoundation.AVCaptureConnection[]
    /**
     * Returns the first connection with an input port of a specified media type.
     * @paramLabel with
     */
    connection(_with: AVFoundation.AVMediaType): AVFoundation.AVCaptureConnection;
    /**
     * Converts a metadata object’s visual properties to layer coordinates.
     * @paramLabel for
     * @paramLabel connection
     */
    transformedMetadataObject(_for: AVFoundation.AVMetadataObject, connection: AVFoundation.AVCaptureConnection): AVFoundation.AVMetadataObject;
    /**
     * Converts a rectangle in the capture output object’s coordinate system to one in the coordinate system used for metadata outputs.
     * @paramLabel fromOutputRect
     */
    metadataOutputRectConverted(fromOutputRect: CoreFoundation.CGRect): CoreFoundation.CGRect;
    /**
     * Converts a rectangle in the coordinate system used for metadata outputs to one in the capture output object’s coordinate system.
     * @paramLabel fromMetadataOutputRect
     */
    outputRectConverted(fromMetadataOutputRect: CoreFoundation.CGRect): CoreFoundation.CGRect;
}