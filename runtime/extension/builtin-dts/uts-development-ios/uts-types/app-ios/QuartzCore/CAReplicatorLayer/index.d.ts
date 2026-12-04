import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as QuartzCore from 'QuartzCore';
import * as Swift from 'Swift';

/**
 * A layer that creates a specified number of sublayer copies with varying geometric, temporal, and color transformations.
 */
export class CAReplicatorLayer extends QuartzCore.CALayer{
    /**
     * The number of copies to create, including the source layers.
     */
    instanceCount: Swift.Int
    /**
     * Defines whether this layer flattens its sublayers into its plane.
     */
    preservesDepth: Swift.Bool
    /**
     * Specifies the delay, in seconds, between replicated copies. Animatable.
     */
    instanceDelay: Swift.Double
    /**
     * The transform matrix applied to the previous instance to produce the current instance. Animatable.
     */
    instanceTransform: QuartzCore.CATransform3D
    /**
     * Defines the color used to multiply the source object. Animatable.
     */
    instanceColor: CoreGraphics.CGColor
    /**
     * Defines the offset added to the red component of the color for each replicated instance. Animatable.
     */
    instanceRedOffset: Swift.Float
    /**
     * Defines the offset added to the green component of the color for each replicated instance. Animatable.
     */
    instanceGreenOffset: Swift.Float
    /**
     * Defines the offset added to the blue component of the color for each replicated instance. Animatable.
     */
    instanceBlueOffset: Swift.Float
    /**
     * Defines the offset added to the alpha component of the color for each replicated instance. Animatable.
     */
    instanceAlphaOffset: Swift.Float
    constructor();
    /**
     * @paramLabel layer
     */
    constructor(layer: any);
}