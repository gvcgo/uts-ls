import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as AVFoundation from 'AVFoundation';

/**
 * An object that represents an HTTP Live Streaming asset variant.
 */
export class AVAssetVariantQualifier extends ObjectiveC.NSObject{
    /**
     * Creates a variant qualifier with a predicate.
     * @paramLabel predicate
     */
    constructor(predicate: Foundation.NSPredicate);
    /**
     * Creates a variant qualifier with a predicate.
     * @paramLabel variant
     */
    constructor(variant: AVFoundation.AVAssetVariant);
    /**
     * Creates a predicate with a width and operator type.
     * @paramLabel forChannelCount
     * @paramLabel mediaSelectionOption
     * @paramLabel operatorType
     */
    static predicate(forChannelCount: Swift.Int, mediaSelectionOption: AVFoundation.AVMediaSelectionOption, operatorType: Foundation.NSComparisonPredicate.Operator): Foundation.NSPredicate;
    /**
     * Creates a predicate with a width and operator type.
     * @paramLabel forPresentationWidth
     * @paramLabel operatorType
     */
    static predicate(forPresentationWidth: CoreGraphics.CGFloat, operatorType: Foundation.NSComparisonPredicate.Operator): Foundation.NSPredicate;
    /**
     * Creates a predicate with a width and operator type.
     * @paramLabel forPresentationHeight
     * @paramLabel operatorType
     */
    static predicate(forPresentationHeight: CoreGraphics.CGFloat, operatorType: Foundation.NSComparisonPredicate.Operator): Foundation.NSPredicate;
}