import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';
import * as RealityKit from 'RealityKit';

/**
 * A gesture recognizer that uses a pan gesture to move an entity.
 */
export class EntityTranslationGestureRecognizer extends UIKit.UIGestureRecognizer{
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
     * Sent to the gesture recognizer when one or more fingers lift from the associated view.
     * @paramLabel _
     * @paramLabel with
     */
    touchesEnded(param1: Swift.Set<UIKit.UITouch>, _with: UIKit.UIEvent): void;
    /**
     * Sent to the gesture recognizer when one or more fingers move in the associated view.
     * @paramLabel _
     * @paramLabel with
     */
    touchesMoved(param1: Swift.Set<UIKit.UITouch>, _with: UIKit.UIEvent): void;
    /**
     * Sent to the gesture recognizer when a system event (such as an incoming phone call) cancels a touch event.
     * @paramLabel _
     * @paramLabel with
     */
    touchesCancelled(param1: Swift.Set<UIKit.UITouch>, _with: UIKit.UIEvent): void;
    /**
     * Overridden to reset internal state when a gesture recognition attempt completes.
     */
    reset(): void;
    /**
     * @paramLabel _
     */
    canPrevent(param1: UIKit.UIGestureRecognizer): Swift.Bool;
    /**
     * The translation of the gesture in the space of the specified entity.
     * @paramLabel in
     */
    translation(_in: RealityKit.Entity): Swift.SIMD3<Swift.Float>;
    /**
     * Sets the translation of the receiver in the entity’s coordinate space
     * @paramLabel _
     * @paramLabel in
     */
    setTranslation(param1: Swift.SIMD3<Swift.Float>, _in: RealityKit.Entity): void;
    /**
     * The velocity of the translation gesture in the space of the specified entity.
     * @paramLabel in
     */
    velocity(_in: RealityKit.Entity): Swift.SIMD3<Swift.Float>;
    /**
     * Returns the unprojected location of the gesture represented by the receiver in the space of the given entity.
     * @paramLabel in
     */
    location(_in: RealityKit.Entity): Swift.SIMD3<Swift.Float>;
    /**
     * @paramLabel target
     * @paramLabel action
     */
    constructor(target: any, action: ObjectiveC.Selector);
}