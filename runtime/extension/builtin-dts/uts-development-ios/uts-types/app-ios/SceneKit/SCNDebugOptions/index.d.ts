import * as Swift from 'Swift';
import * as SceneKit from 'SceneKit';

/**
 * Options for drawing overlays with SceneKit content that can aid in debugging, used with the 
 property.
 */
export class SCNDebugOptions{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * Display the physics shapes for any nodes with attached 
 objects.
     */
    static showPhysicsShapes: SceneKit.SCNDebugOptions
    /**
     * Display the bounding boxes for any nodes with content.
     */
    static showBoundingBoxes: SceneKit.SCNDebugOptions
    /**
     * Display the locations of each 
 object in the scene.
     */
    static showLightInfluences: SceneKit.SCNDebugOptions
    /**
     * Display the regions affected by each 
 object in the scene.
     */
    static showLightExtents: SceneKit.SCNDebugOptions
    /**
     * Display the regions affected by each 
 object in the scene.
     */
    static showPhysicsFields: SceneKit.SCNDebugOptions
    /**
     * Display geometries in the scene with wireframe rendering.
     */
    static showWireframe: SceneKit.SCNDebugOptions
    /**
     * Display only wireframe placeholders for geometries in the scene.
     */
    static renderAsWireframe: SceneKit.SCNDebugOptions
    /**
     * Display visualizations of the skeletal animation parameters for relevant geometries. 
     */
    static showSkeletons: SceneKit.SCNDebugOptions
    /**
     * Display nonsmoothed crease regions for geometries affected by surface subdivision.
     */
    static showCreases: SceneKit.SCNDebugOptions
    /**
     * Display visualizations of the constraint objects acting on nodes in the scene.
     */
    static showConstraints: SceneKit.SCNDebugOptions
    /**
     * Display visualizations for nodes in the scene with attached cameras and their fields of view.
     */
    static showCameras: SceneKit.SCNDebugOptions
}