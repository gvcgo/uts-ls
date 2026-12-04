import * as Swift from 'Swift';
import * as QuartzCore from 'QuartzCore';

/**
 * This mask is used by the 
 property. 
 */
export class CAEdgeAntialiasingMask{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
    rawValue: Swift.UInt32
    static layerLeftEdge: QuartzCore.CAEdgeAntialiasingMask
    static layerRightEdge: QuartzCore.CAEdgeAntialiasingMask
    static layerBottomEdge: QuartzCore.CAEdgeAntialiasingMask
    static layerTopEdge: QuartzCore.CAEdgeAntialiasingMask
}