export * from "./Attribute"

import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as SceneKit from 'SceneKit';

/**
 * A container for the node hierarchy and global properties that together form a displayable 3D scene.
 */
export class SCNScene extends ObjectiveC.NSObject{
    /**
     * The root node of the scene graph.
     */
    rootNode: SceneKit.SCNNode
    /**
     * The physics simulation associated with the scene.
     */
    physicsWorld: SceneKit.SCNPhysicsWorld
    /**
     * Returns the scene attribute for the specified key.
     * @paramLabel forKey
     */
    attribute(forKey: Swift.String): any;
    /**
     * Sets a scene attribute for the specified key.
     * @paramLabel _
     * @paramLabel forKey
     */
    setAttribute(param1: any, forKey: Swift.String): void;
    /**
     * A background to be rendered before the rest of the scene.
     */
    background: SceneKit.SCNMaterialProperty
    /**
     * A cube map texture that depicts the environment surrounding the scene’s contents, used for advanced lighting effects.
     */
    lightingEnvironment: SceneKit.SCNMaterialProperty
    /**
     * Loads a scene from the specified URL.
     * @paramLabel named
     */
    constructor(named: Swift.String);
    /**
     * Loads a scene from the specified URL.
     * @paramLabel named
     * @paramLabel inDirectory
     * @paramLabel options
     */
    constructor(named: Swift.String, inDirectory: Swift.String, options: );
    /**
     * Loads a scene from the specified URL.
     * @paramLabel url
     * @paramLabel options
     */
    constructor(url: Foundation.URL, options: );
    /**
     * Exports the scene and its contents to a file at the specified URL.
     * @paramLabel to
     * @paramLabel options
     * @paramLabel delegate
     * @paramLabel progressHandler
     */
    write(to: Foundation.URL, options: , delegate: SceneKit.SCNSceneExportDelegate, progressHandler: (param0: [Swift.Float, Error, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> void): Swift.Bool;
    /**
     * The distance from a point of view at which the scene’s contents begin to be obscured by fog. Animatable.
     */
    fogStartDistance: CoreGraphics.CGFloat
    /**
     * The distance from a point of view at which the scene’s contents are completely obscured by fog. Animatable.
     */
    fogEndDistance: CoreGraphics.CGFloat
    /**
     * The transition curve for the fog’s intensity between its start and end distances. Animatable.
     */
    fogDensityExponent: CoreGraphics.CGFloat
    /**
     * The color of the fog effect to be rendered with the scene. Animatable.
     */
    fogColor: any
    wantsScreenSpaceReflection: Swift.Bool
    screenSpaceReflectionSampleCount: Swift.Int
    screenSpaceReflectionMaximumDistance: CoreGraphics.CGFloat
    screenSpaceReflectionStride: CoreGraphics.CGFloat
    /**
     * A Boolean value that determines whether to run actions, animations, particle systems, and physics simulations in the scene graph.
     */
    isPaused: Swift.Bool
    /**
     * Loads a scene from the specified URL.
     */
    constructor();
    /**
     * Attaches a particle system to the scene, using the specified transform.
     * @paramLabel _
     * @paramLabel transform
     */
    addParticleSystem(param1: SceneKit.SCNParticleSystem, transform: SceneKit.SCNMatrix4): void;
    /**
     * Removes any particle systems directly attached to the scene.
     */
    removeAllParticleSystems(): void;
    /**
     * Removes a particle system attached to the scene.
     * @paramLabel _
     */
    removeParticleSystem(param1: SceneKit.SCNParticleSystem): void;
    /**
     * The particle systems attached to the scene.
     */
    particleSystems: SceneKit.SCNParticleSystem[]
}