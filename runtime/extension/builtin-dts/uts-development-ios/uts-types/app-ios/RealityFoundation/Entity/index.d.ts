export * from "./ComponentSet"
export * from "./ChildCollection"
export * from "./ParameterSet"

import * as Foundation from 'Foundation';
import * as RealityFoundation from 'RealityFoundation';
import * as Swift from 'Swift';
import * as RealityKit from 'RealityKit';

export class Entity{
    components: RealityKit.Entity.ComponentSet
    scene: RealityKit.Scene
    name: Swift.String
    isActive: Swift.Bool
    isAnchored: Swift.Bool
    isEnabled: Swift.Bool
    isEnabledInHierarchy: Swift.Bool
    constructor();
    /**
     * @paramLabel from
     */
    didClone(from: RealityKit.Entity): void;
    /**
     * @paramLabel named
     */
    findEntity(named: Swift.String): RealityKit.Entity;
    bindableValues: RealityFoundation.BindableValuesReference
    parameters: RealityKit.Entity.ParameterSet
    /**
     * @paramLabel _
     */
    playAudio(param1: RealityKit.AudioResource): RealityKit.AudioPlaybackController;
    /**
     * @paramLabel _
     */
    prepareAudio(param1: RealityKit.AudioResource): RealityKit.AudioPlaybackController;
    stopAllAudio(): void;
    debugDescription: Swift.String
    availableAnimations: RealityKit.AnimationResource[]
    /**
     * @paramLabel recursive
     */
    generateCollisionShapes(recursive: Swift.Bool): void;
    /**
     * @paramLabel by
     * @paramLabel deltaTime
     * @paramLabel relativeTo
     * @paramLabel collisionHandler
     */
    moveCharacter(by: Swift.SIMD3<Swift.Float>, deltaTime: Swift.Float, relativeTo: RealityKit.Entity, collisionHandler: (param0: (RealityFoundation.CharacterControllerComponent.Collision))=> void): RealityFoundation.CharacterControllerComponent.CollisionFlags;
    /**
     * @paramLabel to
     * @paramLabel relativeTo
     */
    teleportCharacter(to: Swift.SIMD3<Swift.Float>, relativeTo: RealityKit.Entity): void;
    characterController: RealityFoundation.CharacterControllerComponent
    characterControllerState: RealityFoundation.CharacterControllerStateComponent
    anchor: RealityKit.HasAnchoring
    /**
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    hashValue: Swift.Int
    id: Swift.UInt64
    /**
     * @paramLabel recursive
     */
    clone(recursive: Swift.Bool): Entity;
    isAccessibilityElement: Swift.Bool
    accessibilityLabel: Swift.String
    accessibilityDescription: Swift.String
    /**
     * @paramLabel named
     * @paramLabel in
     */
    static load(named: Swift.String, _in: Foundation.Bundle): RealityKit.Entity;
    /**
     * @paramLabel named
     * @paramLabel in
     */
    static loadAsync(named: Swift.String, _in: Foundation.Bundle): RealityKit.LoadRequest<RealityKit.Entity>;
    /**
     * @paramLabel contentsOf
     * @paramLabel withName
     */
    static load(contentsOf: Foundation.URL, withName: Swift.String): RealityKit.Entity;
    /**
     * @paramLabel contentsOf
     * @paramLabel withName
     */
    static loadAsync(contentsOf: Foundation.URL, withName: Swift.String): RealityKit.LoadRequest<RealityKit.Entity>;
    /**
     * @paramLabel named
     * @paramLabel in
     */
    static loadAnchor(named: Swift.String, _in: Foundation.Bundle): RealityKit.AnchorEntity;
    /**
     * @paramLabel named
     * @paramLabel in
     */
    static loadAnchorAsync(named: Swift.String, _in: Foundation.Bundle): RealityKit.LoadRequest<RealityKit.AnchorEntity>;
    /**
     * @paramLabel contentsOf
     * @paramLabel withName
     */
    static loadAnchor(contentsOf: Foundation.URL, withName: Swift.String): RealityKit.AnchorEntity;
    /**
     * @paramLabel contentsOf
     * @paramLabel withName
     */
    static loadAnchorAsync(contentsOf: Foundation.URL, withName: Swift.String): RealityKit.LoadRequest<RealityKit.AnchorEntity>;
    /**
     * @paramLabel named
     * @paramLabel in
     */
    static loadBodyTracked(named: Swift.String, _in: Foundation.Bundle): RealityKit.BodyTrackedEntity;
    /**
     * @paramLabel named
     * @paramLabel in
     */
    static loadBodyTrackedAsync(named: Swift.String, _in: Foundation.Bundle): RealityKit.LoadRequest<RealityKit.BodyTrackedEntity>;
    /**
     * @paramLabel contentsOf
     * @paramLabel withName
     */
    static loadBodyTracked(contentsOf: Foundation.URL, withName: Swift.String): RealityKit.BodyTrackedEntity;
    /**
     * @paramLabel contentsOf
     * @paramLabel withName
     */
    static loadBodyTrackedAsync(contentsOf: Foundation.URL, withName: Swift.String): RealityKit.LoadRequest<RealityKit.BodyTrackedEntity>;
    /**
     * @paramLabel named
     * @paramLabel in
     */
    static loadModel(named: Swift.String, _in: Foundation.Bundle): RealityKit.ModelEntity;
    /**
     * @paramLabel named
     * @paramLabel in
     */
    static loadModelAsync(named: Swift.String, _in: Foundation.Bundle): RealityKit.LoadRequest<RealityKit.ModelEntity>;
    /**
     * @paramLabel contentsOf
     * @paramLabel withName
     */
    static loadModel(contentsOf: Foundation.URL, withName: Swift.String): RealityKit.ModelEntity;
    /**
     * @paramLabel contentsOf
     * @paramLabel withName
     */
    static loadModelAsync(contentsOf: Foundation.URL, withName: Swift.String): RealityKit.LoadRequest<RealityKit.ModelEntity>;
    /**
     * @paramLabel named
     * @paramLabel transitionDuration
     * @paramLabel startsPaused
     * @paramLabel recursive
     */
    playAnimation(named: Swift.String, transitionDuration: Swift.Double, startsPaused: Swift.Bool, recursive: Swift.Bool): RealityKit.AnimationPlaybackController;
    /**
     * @paramLabel _
     * @paramLabel transitionDuration
     * @paramLabel startsPaused
     */
    playAnimation(param1: RealityKit.AnimationResource, transitionDuration: Swift.Double, startsPaused: Swift.Bool): RealityKit.AnimationPlaybackController;
    /**
     * @paramLabel recursive
     */
    stopAllAnimations(recursive: Swift.Bool): void;
    /**
     * @paramLabel _
     * @paramLabel transitionDuration
     * @paramLabel blendLayerOffset
     * @paramLabel separateAnimatedValue
     * @paramLabel startsPaused
     * @paramLabel clock
     */
    playAnimation(param1: RealityKit.AnimationResource, transitionDuration: Swift.Double, blendLayerOffset: Swift.Int, separateAnimatedValue: Swift.Bool, startsPaused: Swift.Bool, clock: AnyObject): RealityKit.AnimationPlaybackController;
    defaultAnimationClock: AnyObject
}