export * from "./ParticleProperty"

import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as SceneKit from 'SceneKit';

/**
 * An object that animates and renders a system of small image sprites using a high-level simulation whose general behavior you specify.
 */
export class SCNParticleSystem extends ObjectiveC.NSObject{
    /**
     * Loads a particle system from a file in the app’s bundle resources.
     * @paramLabel named
     * @paramLabel inDirectory
     */
    constructor(named: Swift.String, inDirectory: Swift.String);
    /**
     * The duration, in seconds, over which the system spawns new particles. Animatable.
     */
    emissionDuration: CoreGraphics.CGFloat
    /**
     * The range, in seconds, of randomized emission duration values. Animatable.
     */
    emissionDurationVariation: CoreGraphics.CGFloat
    /**
     * The duration, in seconds, of periods when the system emits no particles. Animatable.
     */
    idleDuration: CoreGraphics.CGFloat
    /**
     * The range, in seconds, of randomized idle duration values. Animatable.
     */
    idleDurationVariation: CoreGraphics.CGFloat
    /**
     * A Boolean value that determines whether the system repeats its emission and idle periods.
     */
    loops: Swift.Bool
    /**
     * The number of particles spawned during each emission period. Animatable.
     */
    birthRate: CoreGraphics.CGFloat
    /**
     * The range of randomized particle birth rate values. Animatable.
     */
    birthRateVariation: CoreGraphics.CGFloat
    /**
     * The duration, in seconds, for which particles are spawned before the system is first rendered. Animatable.
     */
    warmupDuration: CoreGraphics.CGFloat
    /**
     * The shape of the region of space where the system spawns new particles.
     */
    emitterShape: SceneKit.SCNGeometry
    /**
     * The possible locations for newly spawned particles, relative to the emitter shape.
     */
    birthLocation: SceneKit.SCNParticleBirthLocation
    /**
     * The possible initial directions for newly spawned particles, relative to the emitter shape.
     */
    birthDirection: SceneKit.SCNParticleBirthDirection
    /**
     * The range, in degrees, of randomized initial particle directions. Animatable.
     */
    spreadingAngle: CoreGraphics.CGFloat
    /**
     * The initial direction for newly spawned particles. Animatable.
     */
    emittingDirection: SceneKit.SCNVector3
    orientationDirection: SceneKit.SCNVector3
    /**
     * The constant acceleration vector, in units per second per second, applied to all particles in the system. Animatable.
     */
    acceleration: SceneKit.SCNVector3
    /**
     * A Boolean value that specifies whether the particle simulation runs in the local coordinate space of the node containing it.
     */
    isLocal: Swift.Bool
    /**
     * The rotation angle, in degrees, of newly spawned particles. Animatable.
     */
    particleAngle: CoreGraphics.CGFloat
    /**
     * The range, in degrees of randomized initial particle angles. Animatable.
     */
    particleAngleVariation: CoreGraphics.CGFloat
    /**
     * The initial speed, in units per second, for newly spawned particles. Animatable.
     */
    particleVelocity: CoreGraphics.CGFloat
    /**
     * The range, in units per second, of randomized initial particle speeds. Animatable.
     */
    particleVelocityVariation: CoreGraphics.CGFloat
    /**
     * The initial spin rate, in degrees per second, of newly spawned particles. Animatable.
     */
    particleAngularVelocity: CoreGraphics.CGFloat
    /**
     * The range, in degrees per second, of randomized initial angular velocities for particles. Animatable.
     */
    particleAngularVelocityVariation: CoreGraphics.CGFloat
    /**
     * The duration, in seconds, for which each particle is rendered before being removed from the scene. Animatable.
     */
    particleLifeSpan: CoreGraphics.CGFloat
    /**
     * The range, in seconds, of randomized particle life spans. Animatable.
     */
    particleLifeSpanVariation: CoreGraphics.CGFloat
    /**
     * Another particle system to be added to the scene when a particle dies.
     */
    systemSpawnedOnDying: SceneKit.SCNParticleSystem
    /**
     * Another particle system to be added to the scene when a particle collides with scene geometry.
     */
    systemSpawnedOnCollision: SceneKit.SCNParticleSystem
    /**
     * Another particle system to be added to the scene for each living particle in the system.
     */
    systemSpawnedOnLiving: SceneKit.SCNParticleSystem
    /**
     * The texture image SceneKit uses to render each particle.
     */
    particleImage: any
    /**
     * The number of columns for treating the particle image as a grid of animation frames.
     */
    imageSequenceColumnCount: Swift.Int
    /**
     * The number of rows for treating the particle image as a grid of animation frames.
     */
    imageSequenceRowCount: Swift.Int
    /**
     * The index of the first frame in a particle image animation. Animatable.
     */
    imageSequenceInitialFrame: CoreGraphics.CGFloat
    /**
     * The range of randomized initial frames for particle image animation. Animatable.
     */
    imageSequenceInitialFrameVariation: CoreGraphics.CGFloat
    /**
     * The rate, in frames per second, of particle image animation. Animatable.
     */
    imageSequenceFrameRate: CoreGraphics.CGFloat
    /**
     * The range, in frames per second, of randomized frame rates for particle image animation. Animatable.
     */
    imageSequenceFrameRateVariation: CoreGraphics.CGFloat
    /**
     * The animation mode for particle image animation.
     */
    imageSequenceAnimationMode: SceneKit.SCNParticleImageSequenceAnimationMode
    /**
     * The color of newly spawned particles. Animatable.
     */
    particleColor: UIKit.UIColor
    /**
     * The ranges of randomized particle color components. Animatable.
     */
    particleColorVariation: SceneKit.SCNVector4
    /**
     * The rendered size, in units of the scene’s world coordinate space, of the particle image. Animatable.
     */
    particleSize: CoreGraphics.CGFloat
    /**
     * The range of randomized particle sizes. Animatable.
     */
    particleSizeVariation: CoreGraphics.CGFloat
    particleIntensity: CoreGraphics.CGFloat
    particleIntensityVariation: CoreGraphics.CGFloat
    /**
     * The blending mode for compositing particle images into the rendered scene.
     */
    blendMode: SceneKit.SCNParticleBlendMode
    /**
     * A Boolean value that determines whether SceneKit renders particles in black before rendering the particle image.
     */
    isBlackPassEnabled: Swift.Bool
    /**
     * The mode defining whether and how particles may rotate.
     */
    orientationMode: SceneKit.SCNParticleOrientationMode
    /**
     * The mode defining the order in which SceneKit renders the system’s particles.
     */
    sortingMode: SceneKit.SCNParticleSortingMode
    /**
     * A Boolean value that determines whether SceneKit applies lighting to particle images when rendering.
     */
    isLightingEnabled: Swift.Bool
    /**
     * A Boolean value that determines whether gravity, as defined by the scene’s physics simulation, affects the motion of particles.
     */
    isAffectedByGravity: Swift.Bool
    /**
     * A Boolean value that determines whether physics fields in the scene affect the motion of particles.
     */
    isAffectedByPhysicsFields: Swift.Bool
    /**
     * A Boolean value that determines whether particles are removed from the scene upon colliding with another object.
     */
    particleDiesOnCollision: Swift.Bool
    /**
     * The nodes whose geometry the system’s particles can collide with.
     */
    colliderNodes: SceneKit.SCNNode[]
    /**
     * The mass, in kilograms, of each particle in the system. Animatable.
     */
    particleMass: CoreGraphics.CGFloat
    /**
     * The range, in kilograms, of randomized particle masses. Animatable.
     */
    particleMassVariation: CoreGraphics.CGFloat
    /**
     * The restitution coefficient of each particle in the system. Animatable.
     */
    particleBounce: CoreGraphics.CGFloat
    /**
     * The range of randomized restitution coefficients for particles. Animatable.
     */
    particleBounceVariation: CoreGraphics.CGFloat
    /**
     * The friction coefficient of each particle in the system. Animatable.
     */
    particleFriction: CoreGraphics.CGFloat
    /**
     * The range of randomized friction coefficients for particles. Animatable.
     */
    particleFrictionVariation: CoreGraphics.CGFloat
    /**
     * The electric charge, in coulombs, of each particle in the system. Animatable.
     */
    particleCharge: CoreGraphics.CGFloat
    /**
     * The range, in coulombs, of randomized particle charges. Animatable.
     */
    particleChargeVariation: CoreGraphics.CGFloat
    /**
     * A factor that slows particles relative to their velocity. Animatable.
     */
    dampingFactor: CoreGraphics.CGFloat
    /**
     * A multiplier for the speed at which SceneKit runs the particle simulation. Animatable.
     */
    speedFactor: CoreGraphics.CGFloat
    /**
     * A multiplier for stretching particle images along their direction of motion. Animatable.
     */
    stretchFactor: CoreGraphics.CGFloat
    /**
     * The reflectivity exponent SceneKit uses when rendering the particle’s image as a cube map. Animatable.
     */
    fresnelExponent: CoreGraphics.CGFloat
    writesToDepthBuffer: Swift.Bool
    /**
     * A dictionary that optionally associates particle properties with objects that animate a property’s value for each particle.
     */
    propertyControllers: 
    /**
     * Returns the particle system to its initial state.
     */
    reset(): void;
    /**
     * Adds a block that modifies particle properties, to be executed at a specified event in the lifetimes of particles in the system.
     * @paramLabel _
     * @paramLabel forProperties
     * @paramLabel handler
     */
    handle(param1: SceneKit.SCNParticleEvent, forProperties: SceneKit.SCNParticleSystem.ParticleProperty[], handler: (param0: [Swift.UnsafeMutablePointer<Swift.UnsafeMutableRawPointer>, Swift.UnsafeMutablePointer<Swift.Int>, Swift.UnsafeMutablePointer<Swift.UInt32>, Swift.Int])=> void): void;
    /**
     * Adds a block that modifies particle properties, to be executed each time SceneKit renders a frame.
     * @paramLabel forProperties
     * @paramLabel at
     * @paramLabel modifier
     */
    addModifier(forProperties: SceneKit.SCNParticleSystem.ParticleProperty[], at: SceneKit.SCNParticleModifierStage, modifier: (param0: [Swift.UnsafeMutablePointer<Swift.UnsafeMutableRawPointer>, Swift.UnsafeMutablePointer<Swift.Int>, Swift.Int, Swift.Int, Swift.Float])=> void): void;
    /**
     * Removes particle modifier blocks for the specified stage of the particle simulation.
     * @paramLabel at
     */
    removeModifiers(at: SceneKit.SCNParticleModifierStage): void;
    /**
     * Removes all particle modifier blocks associated with the particle system.
     */
    removeAllModifiers(): void;
    /**
     * Loads a particle system from a file in the app’s bundle resources.
     */
    constructor();
}