import * as ObjectiveC from 'ObjectiveC';
import * as Vision from 'Vision';
import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';
import * as CoreFoundation from 'CoreFoundation';

/**
 * Horizon angle information that an image analysis request detects.
 */
export class VNHorizonObservation extends Vision.VNObservation{
    /**
     * Transform applied to the detected horizon.
     */
    transform: CoreFoundation.CGAffineTransform
    /**
     * Angle of the observed horizon.
     */
    angle: CoreGraphics.CGFloat
    /**
     * @paramLabel forImageWidth
     * @paramLabel height
     */
    transform(forImageWidth: Swift.Int, height: Swift.Int): CoreFoundation.CGAffineTransform;
    constructor();
}