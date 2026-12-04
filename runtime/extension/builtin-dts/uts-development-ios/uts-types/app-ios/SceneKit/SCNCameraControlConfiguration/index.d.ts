import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';

/**
 * Properties affecting the behavior of a camera controller.
 */
export interface SCNCameraControlConfiguration<SCNCameraControlConfiguration> extends NSObjectProtocol{
    autoSwitchToFreeCamera: Swift.Bool
    allowsTranslation: Swift.Bool
    flyModeVelocity: CoreGraphics.CGFloat
    panSensitivity: CoreGraphics.CGFloat
    truckSensitivity: CoreGraphics.CGFloat
    rotationSensitivity: CoreGraphics.CGFloat
}