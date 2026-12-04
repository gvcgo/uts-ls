import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as PHASE from 'PHASE';

/**
 * A collection of segments that connect to graph a complex curve over a linear input.
 */
export class PHASEEnvelope extends ObjectiveC.NSObject{
    /**
     * Creates an envelope with a start point and segments.
     * @paramLabel startPoint
     * @paramLabel segments
     */
    constructor(startPoint: Swift.SIMD2<Swift.Double>, segments: PHASE.PHASEEnvelopeSegment[]);
    /**
     * Provides the height of the envelope for an input value. 
     * @paramLabel x
     */
    evaluate(x: Swift.Double): Swift.Double;
    /**
     * The starting point along the envelope's duration.
     */
    startPoint: Swift.SIMD2<Swift.Double>
    /**
     * An array of the envelope's segments.
     */
    segments: PHASE.PHASEEnvelopeSegment[]
    /**
     * The range of the envelope's possible input values.
     */
    domain: PHASE.PHASENumericPair
    /**
     * The bounds of the output value.
     */
    range: PHASE.PHASENumericPair
}