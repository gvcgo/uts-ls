import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreML from 'CoreML';

/**
 * A list or range of sizes that augment an image constraint's default size.
 */
export class MLImageSizeConstraint extends ObjectiveC.NSObject{
    /**
     * Indicator of which properties to inspect for this image size constraint.
     */
    type: CoreML.MLImageSizeConstraintType
    /**
     * The range of widths a model's image feature accepts as input or produces as output.
     */
    pixelsWideRange: Foundation._NSRange
    /**
     * The range of heights a model's image feature accepts as input or produces as output.
     */
    pixelsHighRange: Foundation._NSRange
    /**
     * An array of image sizes a model's image feature accepts as input or produces as output.
     */
    enumeratedImageSizes: CoreML.MLImageSize[]
    constructor();
}