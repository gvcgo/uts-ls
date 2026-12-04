import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as PHASE from 'PHASE';

/**
 * A curved portion of an envelope.
 */
export class PHASEEnvelopeSegment extends ObjectiveC.NSObject{
    /**
     * Creates a curved portion of an envelope.
     * @paramLabel endPoint
     * @paramLabel curveType
     */
    constructor(endPoint: Swift.SIMD2<Swift.Double>, curveType: PHASE.PHASECurveType);
    /**
     * A point that identifies the end of the segment along the envelope.
     */
    endPoint: Swift.SIMD2<Swift.Double>
    /**
     * A curve along the envelope that shapes the segment.
     */
    curveType: PHASE.PHASECurveType
    /**
     * Creates a curved portion of an envelope.
     */
    constructor();
}