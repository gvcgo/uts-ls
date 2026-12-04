import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as QuartzCore from 'QuartzCore';

/**
 * A layer that emits, animates, and renders a particle system.
 */
export class CAEmitterLayer extends QuartzCore.CALayer{
    /**
     * The array emitter cells attached to the layer.
     */
    emitterCells: QuartzCore.CAEmitterCell[]
    /**
     * Defines a multiplier that is applied to the cell-defined birth rate. Animatable
     */
    birthRate: Swift.Float
    /**
     * Defines a multiplier applied to the cell-defined lifetime range when particles are created. Animatable.
     */
    lifetime: Swift.Float
    /**
     * The position of the center of the particle emitter. Animatable.
     */
    emitterPosition: CoreFoundation.CGPoint
    /**
     * Specifies the center of the particle emitter shape along the z-axis. Animatable.
     */
    emitterZPosition: CoreGraphics.CGFloat
    /**
     * Determines the size of the particle emitter shape. Animatable.
     */
    emitterSize: CoreFoundation.CGSize
    /**
     * Determines the depth of the emitter shape.
     */
    emitterDepth: CoreGraphics.CGFloat
    /**
     * Specifies the emitter shape.
     */
    emitterShape: QuartzCore.CAEmitterLayerEmitterShape
    /**
     * Specifies the emitter mode.
     */
    emitterMode: QuartzCore.CAEmitterLayerEmitterMode
    /**
     * Defines how particle cells are rendered into the layer.
     */
    renderMode: QuartzCore.CAEmitterLayerRenderMode
    /**
     * Defines whether the layer flattens the particles into its plane.
     */
    preservesDepth: Swift.Bool
    /**
     * Defines a multiplier applied to the cell-defined particle velocity. Animatable.
     */
    velocity: Swift.Float
    /**
     * Defines a multiplier applied to the cell-defined particle scale.
     */
    scale: Swift.Float
    /**
     * Defines a multiplier applied to the cell-defined particle spin. Animatable.
     */
    spin: Swift.Float
    /**
     * Specifies the seed used to initialize the random number generator.
     */
    seed: Swift.UInt32
    constructor();
    /**
     * @paramLabel layer
     */
    constructor(layer: any);
}