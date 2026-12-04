import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';
import * as RealityKit from 'RealityKit';

/**
 * A gesture recognizer that uses rotation gestures involving two touches to rotate a given entity.
 */
export class EntityRotationGestureRecognizer extends UIKit.UIRotationGestureRecognizer{
    /**
     * The entity the receiver is associated with
     */
    entity: RealityKit.HasCollision
    /**
     * Sent to the gesture recognizer when one or more fingers touch down on the associated entity.
     * @paramLabel _
     * @paramLabel with
     */
    touchesBegan(param1: Swift.Set<UIKit.UITouch>, _with: UIKit.UIEvent): void;
    /**
     * @paramLabel _
     */
    canPrevent(param1: UIKit.UIGestureRecognizer): Swift.Bool;
    /**
     * @paramLabel target
     * @paramLabel action
     */
    constructor(target: any, action: ObjectiveC.Selector);
}