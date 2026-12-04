export * from "./EntityGestures"
export * from "./CameraMode"
export * from "./RenderOptions"
export * from "./Environment"
export * from "./RenderCallbacks"
export * from "./PostProcessContext"
export * from "./DebugOptions"

import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as ARKit from 'ARKit';
import * as simd from 'simd';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';
import * as Foundation from 'Foundation';
import * as RealityKit from 'RealityKit';

/**
 * A view that enables you to display an AR experience with RealityKit.
 */
export class ARView extends UIKit.UIView{
    /**
     * The scene that the view renders and simulates.
     */
    scene: RealityKit.Scene
    /**
     * The current debugging options.
     */
    debugOptions: RealityKit.ARView.DebugOptions
    /**
     * The view’s background, lighting, and acoustic properties.
     */
    environment: RealityKit.ARView.Environment
    /**
     * The transform of the currently active camera.
     */
    cameraTransform: RealityKit.Transform
    /**
     * The entity that defines the listener position and orientation for
 
spatial audio.
     */
    audioListener: RealityKit.Entity
    /**
     * Creates an AR view with the specified dimensions and camera mode.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Creates an AR view with the specified dimensions and camera mode.
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * Creates an AR view with the specified dimensions and camera mode.
     * @paramLabel frame
     * @paramLabel cameraMode
     */
    constructor(frame: CoreFoundation.CGRect, cameraMode: RealityKit.ARView.CameraMode);
    /**
     * Creates an AR view with the specified dimensions and camera mode.
     * @paramLabel frame
     * @paramLabel cameraMode
     * @paramLabel automaticallyConfigureSession
     */
    constructor(frame: CoreFoundation.CGRect, cameraMode: RealityKit.ARView.CameraMode, automaticallyConfigureSession: Swift.Bool);
    /**
     * Takes a screenshot.
     * @paramLabel saveToHDR
     * @paramLabel completion
     */
    snapshot(saveToHDR: Swift.Bool, completion: (param0: (UIKit.UIImage))=> void): void;
    /**
     * A container that holds the view’s render callbacks.
     */
    renderCallbacks: RealityKit.ARView.RenderCallbacks
    /**
     * Tells the view that its window property is set to a new value.
     */
    didMoveToWindow(): void;
    /**
     * The render options that configure the view’s AR session.
     */
    renderOptions: RealityKit.ARView.RenderOptions
    /**
     * Projects a point from the 3D world coordinate system of the scene to the
 
2D pixel coordinate system of the view.
     * @paramLabel _
     */
    project(param1: Swift.SIMD3<Swift.Float>): CoreFoundation.CGPoint;
    /**
     * Maps a 2D point from the pixel coordinate system of a viewport into a 3D
 
coordinate space.
     * @paramLabel _
     * @paramLabel viewport
     */
    unproject(param1: CoreFoundation.CGPoint, viewport: CoreFoundation.CGRect): Swift.SIMD3<Swift.Float>;
    /**
     * Maps a 2D point from the pixel coordinate system of a viewport into a 3D
 
coordinate space.
     * @paramLabel _
     * @paramLabel ontoPlane
     */
    unproject(param1: CoreFoundation.CGPoint, ontoPlane: simd.simd_float4x4): Swift.SIMD3<Swift.Float>;
    /**
     * Maps a 2D point from the pixel coordinate system of a viewport into a 3D
 
coordinate space.
     * @paramLabel _
     * @paramLabel ontoPlane
     * @paramLabel relativeToCamera
     */
    unproject(param1: CoreFoundation.CGPoint, ontoPlane: simd.simd_float4x4, relativeToCamera: Swift.Bool): Swift.SIMD3<Swift.Float>;
    /**
     * Determines the position and direction of a ray through the given point
 
in the 2D space of the view.
     * @paramLabel through
     */
    ray(through: CoreFoundation.CGPoint): [Swift.SIMD3<Swift.Float>, Swift.SIMD3<Swift.Float>];
    /**
     * Searches for objects corresponding to a point in the view based on a set
 
of result types.
     * @paramLabel _
     * @paramLabel query
     * @paramLabel mask
     */
    hitTest(param1: CoreFoundation.CGPoint, query: RealityKit.CollisionCastQueryType, mask: RealityKit.CollisionGroup): RealityKit.CollisionCastHit[];
    /**
     * Finds the entity in the AR scene closest to the specified point.
     * @paramLabel at
     */
    entity(at: CoreFoundation.CGPoint): RealityKit.Entity;
    /**
     * Finds the collection of entities at the specified point in the scene.
     * @paramLabel at
     */
    entities(at: CoreFoundation.CGPoint): RealityKit.Entity[];
    /**
     * Searches for objects corresponding to a point in the view based on a set
 
of result types.
     * @paramLabel _
     * @paramLabel types
     */
    hitTest(param1: CoreFoundation.CGPoint, types: ARKit.ARHitTestResult.ResultType): ARKit.ARHitTestResult[];
    /**
     * Creates a ray-cast query originating from a point in the view, centered
 
on the camera’s field of view.
     * @paramLabel from
     * @paramLabel allowing
     * @paramLabel alignment
     */
    makeRaycastQuery(from: CoreFoundation.CGPoint, allowing: ARKit.ARRaycastQuery.Target, alignment: ARKit.ARRaycastQuery.TargetAlignment): ARKit.ARRaycastQuery;
    /**
     * Performs a tracked ray cast, where a ray is cast into the scene from the
 
center of the camera through a point in the view.
     * @paramLabel from
     * @paramLabel allowing
     * @paramLabel alignment
     * @paramLabel updateHandler
     */
    trackedRaycast(from: CoreFoundation.CGPoint, allowing: ARKit.ARRaycastQuery.Target, alignment: ARKit.ARRaycastQuery.TargetAlignment, updateHandler: (param0: (ARKit.ARRaycastResult[]))=> void): ARKit.ARTrackedRaycast;
    /**
     * Performs a ray cast, where a ray is cast into the scene from the center
 
of the camera through a point in the view, and the results are
 
immediately returned.
     * @paramLabel from
     * @paramLabel allowing
     * @paramLabel alignment
     */
    raycast(from: CoreFoundation.CGPoint, allowing: ARKit.ARRaycastQuery.Target, alignment: ARKit.ARRaycastQuery.TargetAlignment): ARKit.ARRaycastResult[];
    /**
     * The class used to create the layer for view instances.
     */
    static layerClass: Swift.AnyObject.Type
    /**
     * The scale factor of the content in the view.
     */
    contentScaleFactor: CoreGraphics.CGFloat
    /**
     * Tells the view that its superview changed.
     */
    didMoveToSuperview(): void;
    /**
     * Lays out subviews.
     */
    layoutSubviews(): void;
    /**
     * Tells the view that one or more new touches occurred.
     * @paramLabel _
     * @paramLabel with
     */
    touchesBegan(param1: Swift.Set<UIKit.UITouch>, _with: UIKit.UIEvent): void;
    /**
     * Tells the view when one or more touches associated with an event
 
changed.
     * @paramLabel _
     * @paramLabel with
     */
    touchesMoved(param1: Swift.Set<UIKit.UITouch>, _with: UIKit.UIEvent): void;
    /**
     * Tells the view when one or more fingers are raised from the view.
     * @paramLabel _
     * @paramLabel with
     */
    touchesEnded(param1: Swift.Set<UIKit.UITouch>, _with: UIKit.UIEvent): void;
    /**
     * Tells the view when a system event (such as a system alert) cancels a
 
touch sequence.
     * @paramLabel _
     * @paramLabel with
     */
    touchesCancelled(param1: Swift.Set<UIKit.UITouch>, _with: UIKit.UIEvent): void;
    /**
     * Determines whether two gesture recognizers should simultaneously
 
recognize a gesture.
     * @paramLabel _
     * @paramLabel shouldRecognizeSimultaneouslyWith
     */
    gestureRecognizer(param1: UIKit.UIGestureRecognizer, shouldRecognizeSimultaneouslyWith: UIKit.UIGestureRecognizer): Swift.Bool;
    /**
     * Determines whether two gesture recognizers should simultaneously
 
recognize a gesture.
     * @paramLabel _
     * @paramLabel shouldReceive
     */
    gestureRecognizer(param1: UIKit.UIGestureRecognizer, shouldReceive: UIKit.UITouch): Swift.Bool;
    /**
     * The entity that defines the origin of the scene’s physics simulation.
     */
    physicsOrigin: RealityKit.Entity
    /**
     * The AR session that supports the view’s rendering.
     */
    session: ARKit.ARSession
    /**
     * A setting that chooses between the AR session’s camera and a virtual
 
one.
     */
    cameraMode: RealityKit.ARView.CameraMode
    /**
     * An indication of whether to use an automatically configured AR session.
     */
    automaticallyConfigureSession: Swift.Bool
    /**
     * Installs standard gestures onto the given entity, configured to be
 
recognized simultaneously.
     * @paramLabel _
     * @paramLabel for
     */
    installGestures(param1: RealityKit.ARView.EntityGestures, _for: RealityKit.HasCollision): RealityKit.EntityGestureRecognizer[];
}