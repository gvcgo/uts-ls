import * as ObjectiveC from 'ObjectiveC';
import * as Vision from 'Vision';
import * as CoreFoundation from 'CoreFoundation';

/**
 * Affine transform information that an image alignment request produces.
 */
export class VNImageTranslationAlignmentObservation extends Vision.VNImageAlignmentObservation{
    /**
     * The alignment transform to align the floating image with the reference image.
     */
    alignmentTransform: CoreFoundation.CGAffineTransform
    constructor();
}