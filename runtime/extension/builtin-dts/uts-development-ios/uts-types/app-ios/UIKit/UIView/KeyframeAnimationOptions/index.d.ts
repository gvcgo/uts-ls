import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

export namespace UIView{
    /**
     * Key frame animation options used with the 
 method.
     */
    export class KeyframeAnimationOptions{
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        static layoutSubviews: UIKit.UIView.KeyframeAnimationOptions
        static allowUserInteraction: UIKit.UIView.KeyframeAnimationOptions
        static beginFromCurrentState: UIKit.UIView.KeyframeAnimationOptions
        static repeat: UIKit.UIView.KeyframeAnimationOptions
        static autoreverse: UIKit.UIView.KeyframeAnimationOptions
        static overrideInheritedDuration: UIKit.UIView.KeyframeAnimationOptions
        static overrideInheritedOptions: UIKit.UIView.KeyframeAnimationOptions
        static calculationModeLinear: UIKit.UIView.KeyframeAnimationOptions
        static calculationModeDiscrete: UIKit.UIView.KeyframeAnimationOptions
        static calculationModePaced: UIKit.UIView.KeyframeAnimationOptions
        static calculationModeCubic: UIKit.UIView.KeyframeAnimationOptions
        static calculationModeCubicPaced: UIKit.UIView.KeyframeAnimationOptions
    }
}