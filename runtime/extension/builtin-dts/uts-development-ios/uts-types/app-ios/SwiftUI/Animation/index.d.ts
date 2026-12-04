import * as SwiftUI from 'SwiftUI';
import * as Swift from 'Swift';

export class Animation{
    /**
     * @paramLabel response
     * @paramLabel dampingFraction
     * @paramLabel blendDuration
     */
    static spring(response: Swift.Double, dampingFraction: Swift.Double, blendDuration: Swift.Double): SwiftUI.Animation;
    /**
     * @paramLabel response
     * @paramLabel dampingFraction
     * @paramLabel blendDuration
     */
    static interactiveSpring(response: Swift.Double, dampingFraction: Swift.Double, blendDuration: Swift.Double): SwiftUI.Animation;
    static default: SwiftUI.Animation
    /**
     * @paramLabel duration
     */
    static easeInOut(duration: Swift.Double): SwiftUI.Animation;
    static easeInOut: SwiftUI.Animation
    /**
     * @paramLabel duration
     */
    static easeIn(duration: Swift.Double): SwiftUI.Animation;
    static easeIn: SwiftUI.Animation
    /**
     * @paramLabel duration
     */
    static easeOut(duration: Swift.Double): SwiftUI.Animation;
    static easeOut: SwiftUI.Animation
    /**
     * @paramLabel duration
     */
    static linear(duration: Swift.Double): SwiftUI.Animation;
    static linear: SwiftUI.Animation
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel duration
     */
    static timingCurve(param1: Swift.Double, param2: Swift.Double, param3: Swift.Double, param4: Swift.Double, duration: Swift.Double): SwiftUI.Animation;
    /**
     * @paramLabel mass
     * @paramLabel stiffness
     * @paramLabel damping
     * @paramLabel initialVelocity
     */
    static interpolatingSpring(mass: Swift.Double, stiffness: Swift.Double, damping: Swift.Double, initialVelocity: Swift.Double): SwiftUI.Animation;
    /**
     * @paramLabel _
     */
    delay(param1: Swift.Double): SwiftUI.Animation;
    /**
     * @paramLabel _
     */
    speed(param1: Swift.Double): SwiftUI.Animation;
    /**
     * @paramLabel _
     * @paramLabel autoreverses
     */
    repeatCount(param1: Swift.Int, autoreverses: Swift.Bool): SwiftUI.Animation;
    /**
     * @paramLabel autoreverses
     */
    repeatForever(autoreverses: Swift.Bool): SwiftUI.Animation;
    description: Swift.String
    debugDescription: Swift.String
    customMirror: Swift.Mirror
}