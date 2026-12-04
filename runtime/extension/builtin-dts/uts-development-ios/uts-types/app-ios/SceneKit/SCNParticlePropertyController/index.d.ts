import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as QuartzCore from 'QuartzCore';
import * as SceneKit from 'SceneKit';

/**
 * An animation for a single property of the individual particles rendered by a particle system.
 */
export class SCNParticlePropertyController extends ObjectiveC.NSObject{
    /**
     * Creates a particle property controller with the specified Core Animation animation.
     * @paramLabel animation
     */
    constructor(animation: QuartzCore.CAAnimation);
    /**
     * The Core Animation object defining the behavior of the property animation.
     */
    animation: QuartzCore.CAAnimation
    /**
     * The mode that determines input values for the property controller’s animation.
     */
    inputMode: SceneKit.SCNParticleInputMode
    /**
     * A factor for multiplying the input value of the controller’s animation. 
     */
    inputScale: CoreGraphics.CGFloat
    /**
     * An offset to add to the input value of the controller’s animation.
     */
    inputBias: CoreGraphics.CGFloat
    /**
     * A node whose distance to each particle provides input values for the controller’s animation.
     */
    inputOrigin: SceneKit.SCNNode
    /**
     * A particle property that provides input values for this property controller’s animation.
     */
    inputProperty: SceneKit.SCNParticleSystem.ParticleProperty
    /**
     * Creates a particle property controller with the specified Core Animation animation.
     */
    constructor();
}