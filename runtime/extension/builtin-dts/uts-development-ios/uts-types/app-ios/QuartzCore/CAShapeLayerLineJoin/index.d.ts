import * as Swift from 'Swift';
import * as QuartzCore from 'QuartzCore';

export class CAShapeLayerLineJoin{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * Specifies a miter line shape of the joints between connected segments of a stroked path.
     */
    static miter: QuartzCore.CAShapeLayerLineJoin
    /**
     * Specifies a round line shape of the joints between connected segments of a stroked path.
     */
    static round: QuartzCore.CAShapeLayerLineJoin
    /**
     * Specifies a bevel line shape of the joints between connected segments of a stroked path.
     */
    static bevel: QuartzCore.CAShapeLayerLineJoin
}