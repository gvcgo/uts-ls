import * as Swift from 'Swift';
import * as QuartzCore from 'QuartzCore';

export class CAGradientLayerType{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * An axial gradient (also called a linear gradient) varies along an axis between two defined end points. All points that lie on a line perpendicular to the axis have the same color value.
     */
    static axial: QuartzCore.CAGradientLayerType
    static radial: QuartzCore.CAGradientLayerType
    static conic: QuartzCore.CAGradientLayerType
}