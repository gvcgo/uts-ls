import * as UIKit from 'UIKit';

/**
 * An interface for providing the timing information needed to perform animations.
 */
export interface UITimingCurveProvider<UITimingCurveProvider> extends NSCopying, NSCoding{
    /**
     * The type of timing information to use.
     */
    timingCurveType: UIKit.UITimingCurveType
    /**
     * The cubic timing parameters to use.
     */
    cubicTimingParameters: UIKit.UICubicTimingParameters
    /**
     * The spring-based timing parameters to use.
     */
    springTimingParameters: UIKit.UISpringTimingParameters
}