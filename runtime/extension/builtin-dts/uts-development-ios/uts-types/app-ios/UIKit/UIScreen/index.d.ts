export * from "./ReferenceDisplayModeStatus"
export * from "./OverscanCompensation"

import * as Foundation from 'Foundation';
import * as ObjectiveC from 'ObjectiveC';
import * as QuartzCore from 'QuartzCore';
import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';
import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';

/**
 * An object that defines the properties associated with a hardware-based display.
 */
export class UIScreen extends ObjectiveC.NSObject{
    /**
     * Returns an array containing all of the screens attached to the device.
     */
    static screens: UIKit.UIScreen[]
    /**
     * Returns the screen object representing the device’s screen.
     */
    static main: UIKit.UIScreen
    /**
     * The bounding rectangle of the screen, measured in points. 
     */
    bounds: CoreFoundation.CGRect
    /**
     * The natural scale factor associated with the screen.
     */
    scale: CoreGraphics.CGFloat
    /**
     * The display modes that can be associated with the screen. 
     */
    availableModes: UIKit.UIScreenMode[]
    /**
     * The preferred display mode for the screen.
     */
    preferredMode: UIKit.UIScreenMode
    /**
     * The current screen mode associated with the screen.
     */
    currentMode: UIKit.UIScreenMode
    /**
     * For an external screen, this property sets the desired technique to compensate for overscan.
     */
    overscanCompensation: UIKit.UIScreen.OverscanCompensation
    /**
     * The edge inset values needed to avoid clipping the rectangle. 
     */
    overscanCompensationInsets: UIKit.UIEdgeInsets
    /**
     * The screen an external display mirrors from.
     */
    mirrored: UIKit.UIScreen
    /**
     * A Boolean value that indicates whether the system is actively cloning the screen to another destination.
     */
    isCaptured: Swift.Bool
    /**
     * The brightness level of the screen.
     */
    brightness: CoreGraphics.CGFloat
    /**
     * A Boolean value that indicates whether the screen may be dimmed lower than the hardware is normally capable of by emulating it in software.
     */
    wantsSoftwareDimming: Swift.Bool
    /**
     * The current coordinate space of the screen.
     */
    coordinateSpace: UIKit.UICoordinateSpace
    /**
     * The fixed coordinate space of the screen.
     */
    fixedCoordinateSpace: UIKit.UICoordinateSpace
    /**
     * The bounding rectangle of the physical screen, measured in pixels.
     */
    nativeBounds: CoreFoundation.CGRect
    /**
     * The native scale factor for the physical screen.
     */
    nativeScale: CoreGraphics.CGFloat
    /**
     * Returns a display link object for the current screen.
     * @paramLabel withTarget
     * @paramLabel selector
     */
    displayLink(withTarget: any, selector: ObjectiveC.Selector): QuartzCore.CADisplayLink;
    /**
     * The maximum number of frames per second a screen can render.
     */
    maximumFramesPerSecond: Swift.Int
    /**
     * The user-calibrated latency for the current screen.
     */
    calibratedLatency: Swift.Double
    /**
     * The status of the screen’s reference display mode.
     */
    referenceDisplayModeStatus: UIKit.UIScreen.ReferenceDisplayModeStatus
    /**
     * The screen’s current headroom when displaying extended dynamic range content.
     */
    currentEDRHeadroom: CoreGraphics.CGFloat
    /**
     * The screen’s maximum headroom when displaying extended dynamic range content.
     */
    potentialEDRHeadroom: CoreGraphics.CGFloat
    /**
     * The item that is currently focused.
     */
    focusedItem: UIKit.UIFocusItem
    /**
     * The view that is currently focused.
     */
    focusedView: UIKit.UIView
    /**
     * A Boolean value that indicates whether the screen supports focus-based inputs. 
     */
    supportsFocus: Swift.Bool
    /**
     * The frame rectangle for the app window, measured in points.
     */
    applicationFrame: CoreFoundation.CGRect
    constructor();
    /**
     * A notification the system posts when a new screen connects to the device.
     */
    static didConnectNotification: Foundation.NSNotification.Name
    /**
     * A notification the system posts when a screen disconnects from the device.
     */
    static didDisconnectNotification: Foundation.NSNotification.Name
    /**
     * A notification that posts when a screen’s mode changes. 
     */
    static modeDidChangeNotification: Foundation.NSNotification.Name
    /**
     * A notification that posts when a screen’s brightness changes.
     */
    static brightnessDidChangeNotification: Foundation.NSNotification.Name
    /**
     * A notification that posts when the capture status of a screen changes.
     */
    static capturedDidChangeNotification: Foundation.NSNotification.Name
    /**
     * A notification that posts when there’s a change to a screen’s reference display mode status.
     */
    static referenceDisplayModeStatusDidChangeNotification: Foundation.NSNotification.Name
    /**
     * Returns a snapshot view based on the current screen contents.
     * @paramLabel afterScreenUpdates
     */
    snapshotView(afterScreenUpdates: Swift.Bool): UIKit.UIView;
}