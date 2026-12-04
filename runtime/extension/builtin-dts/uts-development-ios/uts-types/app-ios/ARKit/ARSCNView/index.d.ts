import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as simd from 'simd';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as SceneKit from 'SceneKit';
import * as ARKit from 'ARKit';

/**
 * A view that blends virtual 3D content from SceneKit into your augmented reality experience.
 */
export class ARSCNView extends SceneKit.SCNView{
    /**
     * An object you provide to mediate synchronization of the view's AR scene information with SceneKit content. 
     */
    delegate: ARKit.ARSCNViewDelegate
    /**
     * The AR session that manages motion tracking and camera image processing for the view's contents.
     */
    session: ARKit.ARSession
    /**
     * The SceneKit scene to be displayed in the view.
     */
    scene: SceneKit.SCNScene
    /**
     * A Boolean value that specifies whether ARKit creates and updates SceneKit lights in the view's scene.
     */
    automaticallyUpdatesLighting: Swift.Bool
    /**
     * A flag that determines whether SceneKit applies image noise characteristics to your app's virtual content.
     */
    rendersCameraGrain: Swift.Bool
    /**
     * Determines whether the view renders motion blur.
     */
    rendersMotionBlur: Swift.Bool
    /**
     * Returns the AR anchor associated with the specified SceneKit node, if any.
     * @paramLabel for
     */
    anchor(_for: SceneKit.SCNNode): ARKit.ARAnchor;
    /**
     * Returns the SceneKit node associated with the specified AR anchor, if any.
     * @paramLabel for
     */
    node(_for: ARKit.ARAnchor): SceneKit.SCNNode;
    /**
     * Searches for real-world objects or AR anchors in the captured camera image corresponding to a point in the SceneKit view.
     * @paramLabel _
     * @paramLabel types
     */
    hitTest(param1: CoreFoundation.CGPoint, types: ARKit.ARHitTestResult.ResultType): ARKit.ARHitTestResult[];
    /**
     * Creates a raycast query that originates from a point on the view, aligned with the center of the camera's field of view.
     * @paramLabel from
     * @paramLabel allowing
     * @paramLabel alignment
     */
    raycastQuery(from: CoreFoundation.CGPoint, allowing: ARKit.ARRaycastQuery.Target, alignment: ARKit.ARRaycastQuery.TargetAlignment): ARKit.ARRaycastQuery;
    /**
     * @paramLabel frame
     * @paramLabel options
     */
    constructor(frame: CoreFoundation.CGRect, options: );
    /**
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
    /**
     * Returns the projection of a point from 2D view onto a plane in the 3D world space detected by ARKit.
     * @paramLabel _
     * @paramLabel ontoPlane
     */
    unprojectPoint(param1: CoreFoundation.CGPoint, ontoPlane: simd.simd_float4x4): Swift.SIMD3<Swift.Float>;
}