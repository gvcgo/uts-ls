import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as SceneKit from 'SceneKit';

export class SCNCameraController extends ObjectiveC.NSObject{
    delegate: SceneKit.SCNCameraControllerDelegate
    pointOfView: SceneKit.SCNNode
    interactionMode: SceneKit.SCNInteractionMode
    target: SceneKit.SCNVector3
    automaticTarget: Swift.Bool
    worldUp: SceneKit.SCNVector3
    inertiaEnabled: Swift.Bool
    inertiaFriction: Swift.Float
    isInertiaRunning: Swift.Bool
    minimumVerticalAngle: Swift.Float
    maximumVerticalAngle: Swift.Float
    minimumHorizontalAngle: Swift.Float
    maximumHorizontalAngle: Swift.Float
    /**
     * @paramLabel x
     * @paramLabel y
     * @paramLabel z
     */
    translateInCameraSpaceBy(x: Swift.Float, y: Swift.Float, z: Swift.Float): void;
    /**
     * @paramLabel _
     */
    frameNodes(param1: SceneKit.SCNNode[]): void;
    /**
     * @paramLabel x
     * @paramLabel y
     */
    rotateBy(x: Swift.Float, y: Swift.Float): void;
    /**
     * @paramLabel by
     * @paramLabel aroundScreenPoint
     * @paramLabel viewport
     */
    roll(by: Swift.Float, aroundScreenPoint: CoreFoundation.CGPoint, viewport: CoreFoundation.CGSize): void;
    /**
     * @paramLabel by
     * @paramLabel onScreenPoint
     * @paramLabel viewport
     */
    dolly(by: Swift.Float, onScreenPoint: CoreFoundation.CGPoint, viewport: CoreFoundation.CGSize): void;
    /**
     * @paramLabel _
     */
    rollAroundTarget(param1: Swift.Float): void;
    /**
     * @paramLabel toTarget
     */
    dolly(toTarget: Swift.Float): void;
    clearRoll(): void;
    stopInertia(): void;
    /**
     * @paramLabel _
     * @paramLabel withViewport
     */
    beginInteraction(param1: CoreFoundation.CGPoint, withViewport: CoreFoundation.CGSize): void;
    /**
     * @paramLabel _
     * @paramLabel withViewport
     * @paramLabel sensitivity
     */
    continueInteraction(param1: CoreFoundation.CGPoint, withViewport: CoreFoundation.CGSize, sensitivity: CoreGraphics.CGFloat): void;
    /**
     * @paramLabel _
     * @paramLabel withViewport
     * @paramLabel velocity
     */
    endInteraction(param1: CoreFoundation.CGPoint, withViewport: CoreFoundation.CGSize, velocity: CoreFoundation.CGPoint): void;
    constructor();
}