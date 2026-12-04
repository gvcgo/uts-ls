import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * Constants that describe accessibility features for Guided Access.
 */
export class UIGuidedAccessAccessibilityFeature{
    /**
     * Creates a Guided Access accessibility feature with the specified raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * The VoiceOver assistive app. 
     */
    static voiceOver: UIKit.UIGuidedAccessAccessibilityFeature
    /**
     * The Zoom accessibility feature.
     */
    static zoom: UIKit.UIGuidedAccessAccessibilityFeature
    /**
     * The AssistiveTouch accessibility feature.
     */
    static assistiveTouch: UIKit.UIGuidedAccessAccessibilityFeature
    /**
     * The Smart Invert accessibility feature.
     */
    static invertColors: UIKit.UIGuidedAccessAccessibilityFeature
    /**
     * The Grayscale accessibility feature.
     */
    static grayscaleDisplay: UIKit.UIGuidedAccessAccessibilityFeature
}