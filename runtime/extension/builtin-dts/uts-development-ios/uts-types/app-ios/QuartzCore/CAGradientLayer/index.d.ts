import * as ObjectiveC from 'ObjectiveC';
import * as QuartzCore from 'QuartzCore';
import * as CoreFoundation from 'CoreFoundation';
import * as Foundation from 'Foundation';

/**
 * A layer that draws a color gradient over its background color, filling the shape of the layer (including rounded corners)
 */
export class CAGradientLayer extends QuartzCore.CALayer{
    /**
     * An array of 
 objects defining the color of each gradient stop. Animatable.
     */
    colors: any[]
    /**
     * An optional array of NSNumber objects defining the location of each gradient stop. Animatable.
     */
    locations: Foundation.NSNumber[]
    /**
     * The start point of the gradient when drawn in the layer’s coordinate space. Animatable.
     */
    startPoint: CoreFoundation.CGPoint
    /**
     * The end point of the gradient when drawn in the layer’s coordinate space. Animatable.
     */
    endPoint: CoreFoundation.CGPoint
    /**
     * Style of gradient drawn by the layer.
     */
    type: QuartzCore.CAGradientLayerType
    constructor();
    /**
     * @paramLabel layer
     */
    constructor(layer: any);
}