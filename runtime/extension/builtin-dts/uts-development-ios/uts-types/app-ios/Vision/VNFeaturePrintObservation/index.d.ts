import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Vision from 'Vision';

/**
 * An observation that provides the recognized feature print.
 */
export class VNFeaturePrintObservation extends Vision.VNObservation{
    /**
     * The type of each element in the data.
     */
    elementType: Vision.VNElementType
    /**
     * The total number of elements in the data.
     */
    elementCount: Swift.Int
    /**
     * The feature print data.
     */
    data: Foundation.Data
    /**
     * Computes the distance between two feature print observations.
     * @paramLabel _
     * @paramLabel to
     */
    computeDistance(param1: Swift.UnsafeMutablePointer<Swift.Float>, to: Vision.VNFeaturePrintObservation): void;
    constructor();
}