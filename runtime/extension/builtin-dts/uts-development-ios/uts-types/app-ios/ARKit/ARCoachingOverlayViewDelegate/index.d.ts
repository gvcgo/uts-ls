import * as ARKit from 'ARKit';

/**
 * A set of callbacks you implement to be notified of coaching events.
 */
export interface ARCoachingOverlayViewDelegate<ARCoachingOverlayViewDelegate> extends NSObjectProtocol{
    /**
     * Tells you when the user taps the coaching overlay view's Start Over button while the session is relocalizing. 
     * @paramLabel _
     */
    coachingOverlayViewDidRequestSessionReset<ARCoachingOverlayViewDelegate>(param1: ARKit.ARCoachingOverlayView): void;
    /**
     * Tells you when the coaching overlay view activates. 
     * @paramLabel _
     */
    coachingOverlayViewWillActivate<ARCoachingOverlayViewDelegate>(param1: ARKit.ARCoachingOverlayView): void;
    /**
     * Tells you when the coaching experience is completely deactivated. 
     * @paramLabel _
     */
    coachingOverlayViewDidDeactivate<ARCoachingOverlayViewDelegate>(param1: ARKit.ARCoachingOverlayView): void;
}