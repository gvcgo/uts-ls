import * as ObjectiveC from 'ObjectiveC';
import * as simd from 'simd';
import * as CoreImage from 'CoreImage';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as SceneKit from 'SceneKit';

/**
 * A structural element of a scene graph, representing a position and transform in a 3D coordinate space, to which you can attach geometry, lights, cameras, or other displayable content.
 */
export class SCNNode extends ObjectiveC.NSObject{
    /**
     * Creates and returns a node object with the specified geometry attached.
     * @paramLabel geometry
     */
    constructor(geometry: SceneKit.SCNGeometry);
    /**
     * Creates a copy of the node and its children.
     */
    clone(): SCNNode;
    /**
     * Creates an optimized copy of the node and its children.
     */
    flattenedClone(): SCNNode;
    /**
     * A name associated with the node.
     */
    name: Swift.String
    /**
     * The light attached to the node.
     */
    light: SceneKit.SCNLight
    /**
     * The camera attached to the node.
     */
    camera: SceneKit.SCNCamera
    /**
     * The geometry attached to the node.
     */
    geometry: SceneKit.SCNGeometry
    /**
     * The skinner object responsible for skeletal animations of node’s contents.
     */
    skinner: SceneKit.SCNSkinner
    /**
     * The morpher object responsible for blending the node’s geometry.
     */
    morpher: SceneKit.SCNMorpher
    /**
     * The transform applied to the node relative to its parent. Animatable.
     */
    transform: SceneKit.SCNMatrix4
    /**
     * The world transform applied to the node.
     */
    worldTransform: SceneKit.SCNMatrix4
    /**
     * Sets the world transform applied to the node.
     * @paramLabel _
     */
    setWorldTransform(param1: SceneKit.SCNMatrix4): void;
    /**
     * The translation applied to the node. Animatable.
     */
    position: SceneKit.SCNVector3
    /**
     * The node's position relative to the scene's world coordinate space.
     */
    worldPosition: SceneKit.SCNVector3
    /**
     * The node’s orientation, expressed as a rotation angle about an axis. Animatable.
     */
    rotation: SceneKit.SCNVector4
    /**
     * The node’s orientation, expressed as a quaternion. Animatable.
     */
    orientation: SceneKit.SCNVector4
    /**
     * The node's orientation relative to the scene's world coordinate space.
     */
    worldOrientation: SceneKit.SCNVector4
    /**
     * The node’s orientation, expressed as pitch, yaw, and roll angles in radians. Animatable.
     */
    eulerAngles: SceneKit.SCNVector3
    /**
     * The scale factor applied to the node. Animatable.
     */
    scale: SceneKit.SCNVector3
    /**
     * The pivot point for the node’s position, rotation, and scale. Animatable.
     */
    pivot: SceneKit.SCNMatrix4
    /**
     * A Boolean value that determines the visibility of the node’s contents. Animatable.
     */
    isHidden: Swift.Bool
    /**
     * The opacity value of the node. Animatable.
     */
    opacity: CoreGraphics.CGFloat
    /**
     * The order the node’s content is drawn in relative to that of other nodes.
     */
    renderingOrder: Swift.Int
    /**
     * A Boolean value that determines whether SceneKit renders the node’s contents into shadow maps.
     */
    castsShadow: Swift.Bool
    /**
     * A value that indicates how SceneKit should handle the node when rendering movement-related effects.
     */
    movabilityHint: SceneKit.SCNMovabilityHint
    /**
     * The node’s parent in the scene graph hierarchy.
     */
    parent: SceneKit.SCNNode
    /**
     * An array of the node’s children in the scene graph hierarchy.
     */
    childNodes: SceneKit.SCNNode[]
    /**
     * Adds a node to the node’s array of children.
     * @paramLabel _
     */
    addChildNode(param1: SceneKit.SCNNode): void;
    /**
     * Adds a node to the node’s array of children at a specified index.
     * @paramLabel _
     * @paramLabel at
     */
    insertChildNode(param1: SceneKit.SCNNode, at: Swift.Int): void;
    /**
     * Removes the node from its parent’s array of child nodes.
     */
    removeFromParentNode(): void;
    /**
     * Removes a child from the node’s array of children and inserts another node in its place.
     * @paramLabel _
     * @paramLabel with
     */
    replaceChildNode(param1: SceneKit.SCNNode, _with: SceneKit.SCNNode): void;
    /**
     * Returns the first node in the node’s child node subtree with the specified name.
     * @paramLabel withName
     * @paramLabel recursively
     */
    childNode(withName: Swift.String, recursively: Swift.Bool): SceneKit.SCNNode;
    /**
     * Returns all nodes in the node’s child node subtree that satisfy the test applied by a block.
     * @paramLabel passingTest
     */
    childNodes(passingTest: (param0: [SceneKit.SCNNode, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> Swift.Bool): SceneKit.SCNNode[];
    /**
     * Executes the specified block for each of the node’s child and descendant nodes.
     * @paramLabel _
     */
    enumerateChildNodes(param1: (param0: [SceneKit.SCNNode, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> void): void;
    /**
     * Executes the specified block for each of the node’s child and descendant nodes, as well as for the node itself.
     * @paramLabel _
     */
    enumerateHierarchy(param1: (param0: [SceneKit.SCNNode, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> void): void;
    /**
     * Converts a position from the node’s local coordinate space to that of another node.
     * @paramLabel _
     * @paramLabel to
     */
    convertPosition(param1: SceneKit.SCNVector3, to: SceneKit.SCNNode): SceneKit.SCNVector3;
    /**
     * Converts a position from the node’s local coordinate space to that of another node.
     * @paramLabel _
     * @paramLabel from
     */
    convertPosition(param1: SceneKit.SCNVector3, from: SceneKit.SCNNode): SceneKit.SCNVector3;
    /**
     * Converts a direction vector from the node’s local coordinate space to that of another node.
     * @paramLabel _
     * @paramLabel to
     */
    convertVector(param1: SceneKit.SCNVector3, to: SceneKit.SCNNode): SceneKit.SCNVector3;
    /**
     * Converts a direction vector from the node’s local coordinate space to that of another node.
     * @paramLabel _
     * @paramLabel from
     */
    convertVector(param1: SceneKit.SCNVector3, from: SceneKit.SCNNode): SceneKit.SCNVector3;
    /**
     * Converts a transform from the node’s local coordinate space to that of another node.
     * @paramLabel _
     * @paramLabel to
     */
    convertTransform(param1: SceneKit.SCNMatrix4, to: SceneKit.SCNNode): SceneKit.SCNMatrix4;
    /**
     * Converts a transform from the node’s local coordinate space to that of another node.
     * @paramLabel _
     * @paramLabel from
     */
    convertTransform(param1: SceneKit.SCNMatrix4, from: SceneKit.SCNNode): SceneKit.SCNMatrix4;
    /**
     * The physics body associated with the node.
     */
    physicsBody: SceneKit.SCNPhysicsBody
    /**
     * The physics field associated with the node.
     */
    physicsField: SceneKit.SCNPhysicsField
    /**
     * A list of constraints affecting the node’s transformation.
     */
    constraints: SceneKit.SCNConstraint[]
    /**
     * An array of Core Image filters to be applied to the rendered contents of the node.
     */
    filters: CoreImage.CIFilter[]
    /**
     * A node object representing the state of the node as it currently appears onscreen.
     */
    presentation: SceneKit.SCNNode
    /**
     * A Boolean value that determines whether to run actions and animations attached to the node and its child nodes.
     */
    isPaused: Swift.Bool
    /**
     * An object responsible for rendering custom contents for the node using Metal or OpenGL.
     */
    rendererDelegate: SceneKit.SCNNodeRendererDelegate
    /**
     * Searches the node’s child node subtree for objects intersecting a line segment between two specified points.
     * @paramLabel from
     * @paramLabel to
     * @paramLabel options
     */
    hitTestWithSegment(from: SceneKit.SCNVector3, to: SceneKit.SCNVector3, options: ): SceneKit.SCNHitTestResult[];
    /**
     * A mask that defines which categories the node belongs to.
     */
    categoryBitMask: Swift.Int
    /**
     * The focus behavior for a node.
     */
    focusBehavior: SceneKit.SCNNodeFocusBehavior
    /**
     * Creates and returns a node object with the specified geometry attached.
     */
    constructor();
    /**
     * The direction SceneKit treats as "up" in local space for all nodes.
     */
    static localUp: SceneKit.SCNVector3
    /**
     * The direction SceneKit treats as "right" in local space for all nodes.
     */
    static localRight: SceneKit.SCNVector3
    /**
     * The unit vector SceneKit treats as "forward" in local space for all nodes.
     */
    static localFront: SceneKit.SCNVector3
    /**
     * The "up" (+Y) direction vector relative to the node, expressed in world space.
     */
    worldUp: SceneKit.SCNVector3
    /**
     * The "right" (+X) direction vector relative to the node, expressed in world space.
     */
    worldRight: SceneKit.SCNVector3
    /**
     * The "forward" (-Z) direction vector relative to the node, expressed in world space.
     */
    worldFront: SceneKit.SCNVector3
    /**
     * Changes the node's orientation so that the specified forward vector points toward the specified location.
     * @paramLabel at
     */
    look(at: SceneKit.SCNVector3): void;
    /**
     * Changes the node's orientation so that the specified forward vector points toward the specified location.
     * @paramLabel at
     * @paramLabel up
     * @paramLabel localFront
     */
    look(at: SceneKit.SCNVector3, up: SceneKit.SCNVector3, localFront: SceneKit.SCNVector3): void;
    /**
     * Changes the node's position relative to its current position.
     * @paramLabel by
     */
    localTranslate(by: SceneKit.SCNVector3): void;
    /**
     * Changes the node's orientation relative to its current orientation.
     * @paramLabel by
     */
    localRotate(by: SceneKit.SCNVector4): void;
    /**
     * Changes the node's position and orientation, relative to its current transform, through a rotation around the specified point in scene space.
     * @paramLabel by
     * @paramLabel aroundTarget
     */
    rotate(by: SceneKit.SCNVector4, aroundTarget: SceneKit.SCNVector3): void;
    /**
     * The transform applied to the node relative to its parent. Animatable.
     */
    simdTransform: simd.simd_float4x4
    /**
     * The translation applied to the node. Animatable.
     */
    simdPosition: Swift.SIMD3<Swift.Float>
    /**
     * The node’s orientation, expressed as a rotation angle about an axis. Animatable.
     */
    simdRotation: Swift.SIMD4<Swift.Float>
    /**
     * The node’s orientation, expressed as a quaternion. Animatable.
     */
    simdOrientation: simd.simd_quatf
    /**
     * The node’s orientation, expressed as pitch, yaw, and roll angles in radians. Animatable.
     */
    simdEulerAngles: Swift.SIMD3<Swift.Float>
    /**
     * The scale factor applied to the node. Animatable.
     */
    simdScale: Swift.SIMD3<Swift.Float>
    /**
     * The pivot point for the node’s position, rotation, and scale. Animatable.
     */
    simdPivot: simd.simd_float4x4
    /**
     * The node's position relative to the scene's world coordinate space.
     */
    simdWorldPosition: Swift.SIMD3<Swift.Float>
    /**
     * The node's orientation relative to the scene's world coordinate space.
     */
    simdWorldOrientation: simd.simd_quatf
    /**
     * The world transform applied to the node.
     */
    simdWorldTransform: simd.simd_float4x4
    /**
     * Converts a position from the node’s local coordinate space to that of another node.
     * @paramLabel _
     * @paramLabel to
     */
    simdConvertPosition(param1: Swift.SIMD3<Swift.Float>, to: SceneKit.SCNNode): Swift.SIMD3<Swift.Float>;
    /**
     * Converts a position from the node’s local coordinate space to that of another node.
     * @paramLabel _
     * @paramLabel from
     */
    simdConvertPosition(param1: Swift.SIMD3<Swift.Float>, from: SceneKit.SCNNode): Swift.SIMD3<Swift.Float>;
    /**
     * Converts a direction vector from the node’s local coordinate space to that of another node.
     * @paramLabel _
     * @paramLabel to
     */
    simdConvertVector(param1: Swift.SIMD3<Swift.Float>, to: SceneKit.SCNNode): Swift.SIMD3<Swift.Float>;
    /**
     * Converts a direction vector from the node’s local coordinate space to that of another node.
     * @paramLabel _
     * @paramLabel from
     */
    simdConvertVector(param1: Swift.SIMD3<Swift.Float>, from: SceneKit.SCNNode): Swift.SIMD3<Swift.Float>;
    /**
     * Converts a transform from the node’s local coordinate space to that of another node.
     * @paramLabel _
     * @paramLabel to
     */
    simdConvertTransform(param1: simd.simd_float4x4, to: SceneKit.SCNNode): simd.simd_float4x4;
    /**
     * Converts a transform from the node’s local coordinate space to that of another node.
     * @paramLabel _
     * @paramLabel from
     */
    simdConvertTransform(param1: simd.simd_float4x4, from: SceneKit.SCNNode): simd.simd_float4x4;
    /**
     * The direction SceneKit treats as "up" in local space for all nodes.
     */
    static simdLocalUp: Swift.SIMD3<Swift.Float>
    /**
     * The direction SceneKit treats as "right" in local space for all nodes.
     */
    static simdLocalRight: Swift.SIMD3<Swift.Float>
    /**
     * The unit vector SceneKit treats as "forward" in local space for all nodes.
     */
    static simdLocalFront: Swift.SIMD3<Swift.Float>
    /**
     * The "up" (+Y) direction vector relative to the node, expressed in world space.
     */
    simdWorldUp: Swift.SIMD3<Swift.Float>
    /**
     * The "right" (+X) direction vector relative to the node, expressed in world space.
     */
    simdWorldRight: Swift.SIMD3<Swift.Float>
    /**
     * The "forward" (-Z) direction vector relative to the node, expressed in world space.
     */
    simdWorldFront: Swift.SIMD3<Swift.Float>
    /**
     * Changes the node's orientation so that the specified forward vector points toward the specified location.
     * @paramLabel at
     */
    simdLook(at: Swift.SIMD3<Swift.Float>): void;
    /**
     * Changes the node's orientation so that the specified forward vector points toward the specified location.
     * @paramLabel at
     * @paramLabel up
     * @paramLabel localFront
     */
    simdLook(at: Swift.SIMD3<Swift.Float>, up: Swift.SIMD3<Swift.Float>, localFront: Swift.SIMD3<Swift.Float>): void;
    /**
     * Changes the node's position relative to its current position.
     * @paramLabel by
     */
    simdLocalTranslate(by: Swift.SIMD3<Swift.Float>): void;
    /**
     * Changes the node's orientation relative to its current orientation.
     * @paramLabel by
     */
    simdLocalRotate(by: simd.simd_quatf): void;
    /**
     * Changes the node's position and orientation, relative to its current transform, through a rotation around the specified point in scene space.
     * @paramLabel by
     * @paramLabel aroundTarget
     */
    simdRotate(by: simd.simd_quatf, aroundTarget: Swift.SIMD3<Swift.Float>): void;
    /**
     * Attaches a particle system to the node.
     * @paramLabel _
     */
    addParticleSystem(param1: SceneKit.SCNParticleSystem): void;
    /**
     * Removes any particle systems directly attached to the node.
     */
    removeAllParticleSystems(): void;
    /**
     * Removes a particle system attached to the node.
     * @paramLabel _
     */
    removeParticleSystem(param1: SceneKit.SCNParticleSystem): void;
    /**
     * The particle systems attached to the node.
     */
    particleSystems: SceneKit.SCNParticleSystem[]
    /**
     * Adds the specified auto player to the node and begins playback.
     * @paramLabel _
     */
    addAudioPlayer(param1: SceneKit.SCNAudioPlayer): void;
    /**
     * Removes all audio players attached to the node, stopping playback.
     */
    removeAllAudioPlayers(): void;
    /**
     * Removes the specified audio player from the node, stopping playback.
     * @paramLabel _
     */
    removeAudioPlayer(param1: SceneKit.SCNAudioPlayer): void;
    /**
     * The audio players currently attached to the node.
     */
    audioPlayers: SceneKit.SCNAudioPlayer[]
}