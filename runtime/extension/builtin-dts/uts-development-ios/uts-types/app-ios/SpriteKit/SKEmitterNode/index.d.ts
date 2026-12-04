import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as CoreGraphics from 'CoreGraphics';
import * as UIKit from 'UIKit';
import * as SpriteKit from 'SpriteKit';
import * as Swift from 'Swift';

/**
 * A source of various particle effects. 
 */
export class SKEmitterNode extends SpriteKit.SKNode{
    /**
     * Advances the emitter particle simulation.
     * @paramLabel _
     */
    advanceSimulationTime(param1: Swift.Double): void;
    /**
     * Removes all existing particles and restarts the simulation.
     */
    resetSimulation(): void;
    /**
     * The texture to use to render a particle.
     */
    particleTexture: SpriteKit.SKTexture
    /**
     * The blending mode used to blend particles into the framebuffer.
     */
    particleBlendMode: SpriteKit.SKBlendMode
    /**
     * The average initial color for a particle.
     */
    particleColor: UIKit.UIColor
    /**
     * The range of allowed random values for the red component of a particle’s initial color.
     */
    particleColorRedRange: CoreGraphics.CGFloat
    /**
     * The range of allowed random values for the green component of a particle’s initial color.
     */
    particleColorGreenRange: CoreGraphics.CGFloat
    /**
     * The range of allowed random values for the blue component of a particle’s initial color.
     */
    particleColorBlueRange: CoreGraphics.CGFloat
    /**
     * The range of allowed random values for the alpha component of a particle’s initial color.
     */
    particleColorAlphaRange: CoreGraphics.CGFloat
    /**
     * The rate at which the red component of a particle’s color changes per second.
     */
    particleColorRedSpeed: CoreGraphics.CGFloat
    /**
     * The rate at which the green component of a particle’s color changes per second.
     */
    particleColorGreenSpeed: CoreGraphics.CGFloat
    /**
     * The rate at which the blue component of a particle’s color changes per second.
     */
    particleColorBlueSpeed: CoreGraphics.CGFloat
    /**
     * The rate at which the alpha component of a particle’s color changes per second.
     */
    particleColorAlphaSpeed: CoreGraphics.CGFloat
    /**
     * The sequence used to specify the color components of a particle over its lifetime.
     */
    particleColorSequence: SpriteKit.SKKeyframeSequence
    /**
     * The average starting value for the color blend factor.
     */
    particleColorBlendFactor: CoreGraphics.CGFloat
    /**
     * The range of allowed random values for a particle’s starting color blend factor.
     */
    particleColorBlendFactorRange: CoreGraphics.CGFloat
    /**
     * The rate at which the color blend factor changes per second.
     */
    particleColorBlendFactorSpeed: CoreGraphics.CGFloat
    /**
     * The sequence used to specify the color blend factor of a particle over its lifetime.
     */
    particleColorBlendFactorSequence: SpriteKit.SKKeyframeSequence
    /**
     * The average starting position for a particle.
     */
    particlePosition: CoreFoundation.CGPoint
    /**
     * The range of allowed random values for a particle’s position.
     */
    particlePositionRange: CoreFoundation.CGVector
    /**
     * The average initial speed of a new particle, in points per second.
     */
    particleSpeed: CoreGraphics.CGFloat
    /**
     * The range of allowed random values for a particle’s initial speed.
     */
    particleSpeedRange: CoreGraphics.CGFloat
    /**
     * The average initial direction of a particle, expressed as an angle in radians.
     */
    emissionAngle: CoreGraphics.CGFloat
    /**
     * The range of allowed random values for a particle’s initial direction, expressed as an angle in radians.
     */
    emissionAngleRange: CoreGraphics.CGFloat
    /**
     * The acceleration to apply to a particle’s horizontal velocity.
     */
    xAcceleration: CoreGraphics.CGFloat
    /**
     * The acceleration to apply to a particle’s vertical velocity.
     */
    yAcceleration: CoreGraphics.CGFloat
    /**
     * The rate at which new particles are created.
     */
    particleBirthRate: CoreGraphics.CGFloat
    /**
     * The number of particles the emitter should emit before stopping.
     */
    numParticlesToEmit: Swift.Int
    /**
     * The average lifetime of a particle, in seconds.
     */
    particleLifetime: CoreGraphics.CGFloat
    /**
     * The range of allowed random values for a particle’s lifetime.
     */
    particleLifetimeRange: CoreGraphics.CGFloat
    /**
     * The average initial rotation of a particle, expressed as an angle in radians.
     */
    particleRotation: CoreGraphics.CGFloat
    /**
     * The range of allowed random values for a particle’s initial rotation, expressed as an angle in radians.
     */
    particleRotationRange: CoreGraphics.CGFloat
    /**
     * The speed at which a particle rotates, expressed in radians per second.
     */
    particleRotationSpeed: CoreGraphics.CGFloat
    /**
     * The starting size of each particle.
     */
    particleSize: CoreFoundation.CGSize
    /**
     * The average initial scale factor of a particle.
     */
    particleScale: CoreGraphics.CGFloat
    /**
     * The range of allowed random values for a particle’s initial scale.
     */
    particleScaleRange: CoreGraphics.CGFloat
    /**
     * The rate at which a particle’s scale factor changes per second.
     */
    particleScaleSpeed: CoreGraphics.CGFloat
    /**
     * The sequence used to specify the scale factor of a particle over its lifetime.
     */
    particleScaleSequence: SpriteKit.SKKeyframeSequence
    /**
     * The average starting alpha value for a particle.
     */
    particleAlpha: CoreGraphics.CGFloat
    /**
     * The range of allowed random values for a particle’s starting alpha value.
     */
    particleAlphaRange: CoreGraphics.CGFloat
    /**
     * The rate at which the alpha value of a particle changes per second.
     */
    particleAlphaSpeed: CoreGraphics.CGFloat
    /**
     * The sequence used to specify the alpha value of a particle over its lifetime.
     */
    particleAlphaSequence: SpriteKit.SKKeyframeSequence
    /**
     * An action executed by new particles.
     */
    particleAction: SpriteKit.SKAction
    /**
     * A mask that defines which categories of physics fields can exert forces on the particles.
     */
    fieldBitMask: Swift.UInt32
    /**
     * The target node that renders the emitter’s particles.
     */
    targetNode: SpriteKit.SKNode
    /**
     * A custom shader used to determine how particles are rendered.
     */
    shader: SpriteKit.SKShader
    /**
     * The values of each attribute associated with the node's attached shader.
     */
    attributeValues: 
    /**
     * Gets the value of a shader attribute.
     * @paramLabel forAttributeNamed
     */
    value(forAttributeNamed: Swift.String): SpriteKit.SKAttributeValue;
    /**
     * Sets an attribute value for an attached shader.
     * @paramLabel _
     * @paramLabel forAttribute
     */
    setValue(param1: SpriteKit.SKAttributeValue, forAttribute: Swift.String): void;
    /**
     * The average starting depth of a particle.
     */
    particleZPosition: CoreGraphics.CGFloat
    /**
     * The order in which the emitter’s particles are rendered.
     */
    particleRenderOrder: SpriteKit.SKParticleRenderOrder
    /**
     * The range of allowed random values for a particle’s depth.
     */
    particleZPositionRange: CoreGraphics.CGFloat
    /**
     * The speed at which the particle’s depth changes.
     */
    particleZPositionSpeed: CoreGraphics.CGFloat
    constructor();
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * @paramLabel fileNamed
     */
    constructor(fileNamed: Swift.String);
    /**
     * @paramLabel fileNamed
     * @paramLabel securelyWithClasses
     */
    constructor(fileNamed: Swift.String, securelyWithClasses: Swift.Set<Swift.AnyHashable>);
}