import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as SpriteKit from 'SpriteKit';
import * as ARKit from 'ARKit';

/**
 * A view that blends virtual 2D content from SpriteKit into the 3D space of an augmented reality experience.
 */
export class ARSKView extends SpriteKit.SKView{
    /**
     * An object you provide to mediate synchronization of the view's AR scene information with SpriteKit content. 
     */
    delegate: ARKit.ARSKViewDelegate
    /**
     * The AR session that manages motion tracking and camera image processing for the view's contents.
     */
    session: ARKit.ARSession
    /**
     * Returns the AR anchor associated with the specified SpriteKit node, if any.
     * @paramLabel for
     */
    anchor(_for: SpriteKit.SKNode): ARKit.ARAnchor;
    /**
     * Returns the SpriteKit node associated with the specified AR anchor, if any.
     * @paramLabel for
     */
    node(_for: ARKit.ARAnchor): SpriteKit.SKNode;
    /**
     * Searches for real-world objects or AR anchors in the captured camera image corresponding to a point in the SpriteKit view.
     * @paramLabel _
     * @paramLabel types
     */
    hitTest(param1: CoreFoundation.CGPoint, types: ARKit.ARHitTestResult.ResultType): ARKit.ARHitTestResult[];
    /**
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}