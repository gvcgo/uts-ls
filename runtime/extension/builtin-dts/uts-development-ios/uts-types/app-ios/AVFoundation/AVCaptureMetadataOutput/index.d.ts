import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as Dispatch from 'Dispatch';
import * as AVFoundation from 'AVFoundation';

/**
 * A capture output for processing timed metadata produced by a capture session.
 */
export class AVCaptureMetadataOutput extends AVFoundation.AVCaptureOutput{
    /**
     * Creates a new capture metadata output.
     */
    constructor();
    /**
     * Sets the delegate and dispatch queue to use handle callbacks. 
     * @paramLabel _
     * @paramLabel queue
     */
    setMetadataObjectsDelegate(param1: AVFoundation.AVCaptureMetadataOutputObjectsDelegate, queue: Dispatch.DispatchQueue): void;
    /**
     * The delegate of the capture metadata output object.
     */
    metadataObjectsDelegate: AVFoundation.AVCaptureMetadataOutputObjectsDelegate
    /**
     * The dispatch queue on which to execute the delegate’s methods.
     */
    metadataObjectsCallbackQueue: Dispatch.DispatchQueue
    /**
     * An array of strings identifying the types of metadata objects that can be captured.
     */
    availableMetadataObjectTypes: AVFoundation.AVMetadataObject.ObjectType[]
    /**
     * An array of strings identifying the types of metadata objects  to process. 
     */
    metadataObjectTypes: 
    /**
     * A rectangle of interest for limiting the search area for visual metadata.
     */
    rectOfInterest: CoreFoundation.CGRect
}