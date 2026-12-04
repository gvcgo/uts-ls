export * from "./GuidedAccessRestrictionState"
export * from "./GuidedAccessError"
export * from "./ZoomType"
export * from "./HearingDeviceEar"
export * from "./AssistiveTechnologyIdentifier"
export * from "./Notification"

import * as CoreFoundation from 'CoreFoundation';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * A namespace for accessibility symbols for UIKit apps.
 */
export class UIAccessibility{
    /**
     * Creates an accessibility structure.
     * @paramLabel _reserved
     */
    constructor(_reserved: Swift.UnsafeMutableRawPointer);
    /**
     * A notification that UIKit posts when the system finishes reading an announcement.
     */
    static announcementDidFinishNotification: Foundation.NSNotification.Name
    /**
     * The text of the announcement.
     */
    static announcementStringValueUserInfoKey: Swift.String
    /**
     * A Boolean value that indicates whether the announcement is successful.
     */
    static announcementWasSuccessfulUserInfoKey: Swift.String
    /**
     * A notification that UIKit posts when an assistive app focuses on an accessibility element. 
     */
    static elementFocusedNotification: Foundation.NSNotification.Name
    /**
     * The element currently in focus by the assistive app.
     */
    static focusedElementUserInfoKey: Swift.String
    /**
     * The element previously in focus by the assistive app. 
     */
    static unfocusedElementUserInfoKey: Swift.String
    /**
     * The identifier of the assistive app.
     */
    static assistiveTechnologyUserInfoKey: Swift.String
    /**
     * Converts the specified path object to screen coordinates and returns a new path object with the results. 
     * @paramLabel _
     * @paramLabel in
     */
    static convertToScreenCoordinates(param1: CoreFoundation.CGRect, _in: UIKit.UIView): CoreFoundation.CGRect;
    /**
     * Converts the specified path object to screen coordinates and returns a new path object with the results. 
     * @paramLabel _
     * @paramLabel in
     */
    static convertToScreenCoordinates(param1: UIKit.UIBezierPath, _in: UIKit.UIView): UIKit.UIBezierPath;
    /**
     * Returns the accessibility element that’s currently in focus by the specified assistive app.
     * @paramLabel using
     */
    static focusedElement(using: UIKit.UIAccessibility.AssistiveTechnologyIdentifier): any;
    /**
     * Posts a notification to assistive apps.
     * @paramLabel notification
     * @paramLabel argument
     */
    static post(notification: UIKit.UIAccessibility.Notification, argument: any): void;
    /**
     * A Boolean value that indicates whether VoiceOver is in an enabled state.
     */
    static isVoiceOverRunning: Swift.Bool
    /**
     * A notification that UIKit posts when VoiceOver starts or stops.
     */
    static voiceOverStatusDidChangeNotification: Foundation.NSNotification.Name
    /**
     * A Boolean value that indicates whether the Mono Audio setting is in an enabled state.
     */
    static isMonoAudioEnabled: Swift.Bool
    /**
     * A notification that UIKit posts when system audio changes from stereo to mono.
     */
    static monoAudioStatusDidChangeNotification: Foundation.NSNotification.Name
    /**
     * A Boolean value that indicates whether the Closed Captions + SDH setting is in an enabled state.
     */
    static isClosedCaptioningEnabled: Swift.Bool
    /**
     * A notification that UIKit posts when the setting for Closed Captions + SDH changes.
     */
    static closedCaptioningStatusDidChangeNotification: Foundation.NSNotification.Name
    /**
     * A Boolean value that indicates whether the Classic Invert setting is in an enabled state.
     */
    static isInvertColorsEnabled: Swift.Bool
    /**
     * A notification that UIKit posts when the settings for inverted colors change.  
     */
    static invertColorsStatusDidChangeNotification: Foundation.NSNotification.Name
    /**
     * A Boolean value that indicates whether the Guided Access setting is in an enabled state.
     */
    static isGuidedAccessEnabled: Swift.Bool
    /**
     * A notification that indicates when a Guided Access session starts or ends.  
     */
    static guidedAccessStatusDidChangeNotification: Foundation.NSNotification.Name
    /**
     * A Boolean value that indicates whether the Bold Text setting is in an enabled state.
     */
    static isBoldTextEnabled: Swift.Bool
    /**
     * A notification that UIKit posts when the system’s Bold Text setting changes. 
     */
    static boldTextStatusDidChangeNotification: Foundation.NSNotification.Name
    /**
     * A Boolean value that indicates whether the Button Shapes setting is in an enabled state.
     */
    static buttonShapesEnabled: Swift.Bool
    /**
     * A notification that UIKit posts when the system’s Button Shapes setting changes.
     */
    static buttonShapesEnabledStatusDidChangeNotification: Foundation.NSNotification.Name
    /**
     * A Boolean value that indicates whether the Color Filters and the Grayscale settings are in an enabled state.
     */
    static isGrayscaleEnabled: Swift.Bool
    /**
     * A notification that UIKit posts when the system’s Grayscale setting changes.
     */
    static grayscaleStatusDidChangeNotification: Foundation.NSNotification.Name
    /**
     * A Boolean value that indicates whether the Reduce Transparency setting is in an enabled state.
     */
    static isReduceTransparencyEnabled: Swift.Bool
    /**
     * A notification that UIKit posts when the system’s Reduce Transparency setting changes.
     */
    static reduceTransparencyStatusDidChangeNotification: Foundation.NSNotification.Name
    /**
     * A Boolean value that indicates whether the Reduce Motion setting is in an enabled state.
     */
    static isReduceMotionEnabled: Swift.Bool
    /**
     * A notification that UIKit posts when the system’s Reduce Motion setting changes.
     */
    static reduceMotionStatusDidChangeNotification: Foundation.NSNotification.Name
    /**
     * A Boolean value that indicates whether the Reduce Motion and the Prefer Cross-Fade Transitions settings are in an enabled state.
     */
    static prefersCrossFadeTransitions: Swift.Bool
    /**
     * A notification that UIKit posts when the system’s Prefer Cross-Fade Transitions setting changes.
     */
    static prefersCrossFadeTransitionsStatusDidChange: Foundation.NSNotification.Name
    /**
     * A Boolean value that indicates whether the Auto-Play Video Previews setting is in an enabled state.
     */
    static isVideoAutoplayEnabled: Swift.Bool
    /**
     * A notification that UIKit posts when the system’s Auto-Play Video Previews setting changes.
     */
    static videoAutoplayStatusDidChangeNotification: Foundation.NSNotification.Name
    /**
     * A Boolean value that indicates whether the Increase Contrast setting is in an enabled state.
     */
    static isDarkerSystemColorsEnabled: Swift.Bool
    /**
     * A notification that UIKit posts when the system’s Increase Contrast setting changes.
     */
    static darkerSystemColorsStatusDidChangeNotification: Foundation.NSNotification.Name
    /**
     * A Boolean value that indicates whether the Switch Control setting is in an enabled state.
     */
    static isSwitchControlRunning: Swift.Bool
    /**
     * A notification that UIKit posts when the system’s Switch Control setting changes.
     */
    static switchControlStatusDidChangeNotification: Foundation.NSNotification.Name
    /**
     * A Boolean value that indicates whether the Speak Selection setting is in an enabled state.
     */
    static isSpeakSelectionEnabled: Swift.Bool
    /**
     * A notification that UIKit posts when the system’s Speak Selection setting changes.
     */
    static speakSelectionStatusDidChangeNotification: Foundation.NSNotification.Name
    /**
     * A Boolean value that indicates whether the Speak Screen setting is in an enabled state.
     */
    static isSpeakScreenEnabled: Swift.Bool
    /**
     * A notification that UIKit posts when the system’s Speak Screen setting changes.
     */
    static speakScreenStatusDidChangeNotification: Foundation.NSNotification.Name
    /**
     * A Boolean value that indicates whether the Shake to Undo setting is in an enabled state.
     */
    static isShakeToUndoEnabled: Swift.Bool
    /**
     * A notification that UIKit posts when the system's Shake to Undo setting changes.
     */
    static shakeToUndoDidChangeNotification: Foundation.NSNotification.Name
    /**
     * A Boolean value that indicates whether AssistiveTouch is in an enabled state.
     */
    static isAssistiveTouchRunning: Swift.Bool
    /**
     * A notification that indicates a change in the status of AssistiveTouch.
     */
    static assistiveTouchStatusDidChangeNotification: Foundation.NSNotification.Name
    /**
     * A Boolean value that indicates whether the Differentiate Without Color setting is in an enabled state.
     */
    static shouldDifferentiateWithoutColor: Swift.Bool
    /**
     * A notification that UIKit posts when the system’s Differentiate Without Color setting changes.
     */
    static differentiateWithoutColorDidChangeNotification: Foundation.NSNotification.Name
    /**
     * A Boolean value that indicates whether the On/Off Labels setting is in an enabled state.
     */
    static isOnOffSwitchLabelsEnabled: Swift.Bool
    /**
     * A notification that UIKit posts when the system’s On/Off Labels setting changes.
     */
    static onOffSwitchLabelsDidChangeNotification: Foundation.NSNotification.Name
    /**
     * Transitions the app to or from Single App mode asynchronously.
     * @paramLabel enabled
     * @paramLabel completionHandler
     */
    static requestGuidedAccessSession(enabled: Swift.Bool, completionHandler: (param0: (Swift.Bool))=> void): void;
    /**
     * The current pairing status of Made for iPhone hearing devices.
     */
    static hearingDevicePairedEar: UIKit.UIAccessibility.HearingDeviceEar
    /**
     * A notification that UIKit posts when there is a change to the currently paired hearing devices.
     */
    static hearingDevicePairedEarDidChangeNotification: Foundation.NSNotification.Name
    /**
     * Notifies the system when the app’s focus changes to a new location.
     * @paramLabel zoomType
     * @paramLabel toFrame
     * @paramLabel in
     */
    static zoomFocusChanged(zoomType: UIKit.UIAccessibility.ZoomType, toFrame: CoreFoundation.CGRect, _in: UIKit.UIView): void;
    /**
     * Warns users that app-specific gestures conflict with the system-defined Zoom accessibility gestures.
     */
    static registerGestureConflictWithZoom(): void;
    /**
     * A string that identifies the Guided Access error domain.
     */
    static guidedAccessErrorDomain: Swift.String
    /**
     * Returns the restriction state for the specified guided access restriction.
     * @paramLabel forIdentifier
     */
    static guidedAccessRestrictionState(forIdentifier: Swift.String): UIKit.UIAccessibility.GuidedAccessRestrictionState;
    /**
     * Enables or disables the specified accessibility features while using Guided Access.
     * @paramLabel features
     * @paramLabel enabled
     * @paramLabel completionHandler
     */
    static configureForGuidedAccess(features: UIKit.UIGuidedAccessAccessibilityFeature, enabled: Swift.Bool, completionHandler: (param0: [Swift.Bool, Error])=> void): void;
}