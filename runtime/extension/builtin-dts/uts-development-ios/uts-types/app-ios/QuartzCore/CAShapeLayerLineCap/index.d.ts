import * as Swift from 'Swift';
import * as QuartzCore from 'QuartzCore';

export class CAShapeLayerLineCap{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * Specifies a butt line cap style for endpoints for an open path when stroked.
     */
    static butt: QuartzCore.CAShapeLayerLineCap
    /**
     * Specifies a round line cap style for endpoints for an open path when stroked.
     */
    static round: QuartzCore.CAShapeLayerLineCap
    /**
     * Specifies a square line cap style for endpoints for an open path when stroked.
     */
    static square: QuartzCore.CAShapeLayerLineCap
}