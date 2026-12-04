import * as ObjectiveC from 'ObjectiveC';
import * as CoreImage from 'CoreImage';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';
import * as SpriteKit from 'SpriteKit';

/**
 * An object used to perform an animated transition to a new scene.
 */
export class SKTransition extends ObjectiveC.NSObject{
    /**
     * Creates a cross fade transition.
     * @paramLabel withDuration
     */
    static crossFade(withDuration: Swift.Double): SpriteKit.SKTransition;
    /**
     * Creates a transition that first fades to black and then fades to the new scene.
     * @paramLabel withDuration
     */
    static fade(withDuration: Swift.Double): SpriteKit.SKTransition;
    /**
     * Creates a transition that first fades to black and then fades to the new scene.
     * @paramLabel with
     * @paramLabel duration
     */
    static fade(_with: UIKit.UIColor, duration: Swift.Double): SpriteKit.SKTransition;
    /**
     * Creates a transition where the two scenes are flipped across a horizontal line running through the center of the view.
     * @paramLabel withDuration
     */
    static flipHorizontal(withDuration: Swift.Double): SpriteKit.SKTransition;
    /**
     * Creates a transition where the two scenes are flipped across a vertical line running through the center of the view.
     * @paramLabel withDuration
     */
    static flipVertical(withDuration: Swift.Double): SpriteKit.SKTransition;
    /**
     * Creates a transition where the old scene moves out of the view, revealing the new scene underneath it.
     * @paramLabel with
     * @paramLabel duration
     */
    static reveal(_with: SpriteKit.SKTransitionDirection, duration: Swift.Double): SpriteKit.SKTransition;
    /**
     * Creates a transition where the new scene moves in on top of the old scene.
     * @paramLabel with
     * @paramLabel duration
     */
    static moveIn(_with: SpriteKit.SKTransitionDirection, duration: Swift.Double): SpriteKit.SKTransition;
    /**
     * Creates a transition where the new scene moves in, pushing the old scene out of the view.
     * @paramLabel with
     * @paramLabel duration
     */
    static push(_with: SpriteKit.SKTransitionDirection, duration: Swift.Double): SpriteKit.SKTransition;
    /**
     * Creates a transition where the new scene appears as a pair of opening horizontal doors.
     * @paramLabel withDuration
     */
    static doorsOpenHorizontal(withDuration: Swift.Double): SpriteKit.SKTransition;
    /**
     * Creates a transition where the new scene appears as a pair of opening vertical doors.
     * @paramLabel withDuration
     */
    static doorsOpenVertical(withDuration: Swift.Double): SpriteKit.SKTransition;
    /**
     * Creates a transition where the new scene appears as a pair of closing horizontal doors.
     * @paramLabel withDuration
     */
    static doorsCloseHorizontal(withDuration: Swift.Double): SpriteKit.SKTransition;
    /**
     * Creates a transition where the new scene appears as a pair of closing vertical doors.
     * @paramLabel withDuration
     */
    static doorsCloseVertical(withDuration: Swift.Double): SpriteKit.SKTransition;
    /**
     * Creates a transition where the previous scene disappears as a pair of opening doors. 
     * @paramLabel withDuration
     */
    static doorway(withDuration: Swift.Double): SpriteKit.SKTransition;
    /**
     * Creates a transition that uses a Core Image filter to perform the transition.
     * @paramLabel ciFilter
     * @paramLabel duration
     */
    constructor(ciFilter: CoreImage.CIFilter, duration: Swift.Double);
    /**
     * A Boolean value that determines whether the incoming scene is paused during the transition.
     */
    pausesIncomingScene: Swift.Bool
    /**
     * A Boolean value that determines whether the outgoing scene is paused during the transition.
     */
    pausesOutgoingScene: Swift.Bool
    /**
     * Creates a transition that uses a Core Image filter to perform the transition.
     */
    constructor();
}