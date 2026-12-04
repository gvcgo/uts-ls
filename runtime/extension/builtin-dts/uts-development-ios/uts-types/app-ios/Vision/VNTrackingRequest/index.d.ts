import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Vision from 'Vision';

/**
 * The abstract superclass for image analysis requests that track unique features across multiple images or video frames.
 */
export class VNTrackingRequest extends Vision.VNImageBasedRequest{
    /**
     * The observation object defining a region to track.
     */
    inputObservation: Vision.VNDetectedObjectObservation
    /**
     * A value for specifying whether to prioritize speed or location accuracy.
     */
    trackingLevel: Vision.VNRequestTrackingLevel
    /**
     * A Boolean that indicates the last frame in a tracking sequence.
     */
    isLastFrame: Swift.Bool
}