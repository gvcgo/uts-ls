import * as ObjectiveC from 'ObjectiveC';
import * as Vision from 'Vision';

/**
 * An observation that contains a grayscale heat map of important areas across an image.
 */
export class VNSaliencyImageObservation extends Vision.VNPixelBufferObservation{
    /**
     * A collection of objects describing the distinct areas of the saliency heat map.
     */
    salientObjects: Vision.VNRectangleObservation[]
    constructor();
}