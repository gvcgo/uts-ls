import * as CoreFoundation from 'CoreFoundation';
import * as CarPlay from 'CarPlay';
import * as Swift from 'Swift';

/**
 * The protocol an object implements to handle events from a map template.
 */
export interface CPMapTemplateDelegate<CPMapTemplateDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate that the pan gesture changed.
     * @paramLabel _
     * @paramLabel shouldShowNotificationFor
     */
    mapTemplate<CPMapTemplateDelegate>(param1: CarPlay.CPMapTemplate, shouldShowNotificationFor: CarPlay.CPManeuver): Swift.Bool;
    /**
     * Tells the delegate that the pan gesture changed.
     * @paramLabel _
     * @paramLabel shouldUpdateNotificationFor
     * @paramLabel with
     */
    mapTemplate<CPMapTemplateDelegate>(param1: CarPlay.CPMapTemplate, shouldUpdateNotificationFor: CarPlay.CPManeuver, _with: CarPlay.CPTravelEstimates): Swift.Bool;
    /**
     * Tells the delegate that the pan gesture changed.
     * @paramLabel _
     * @paramLabel shouldShowNotificationFor
     */
    mapTemplate<CPMapTemplateDelegate>(param1: CarPlay.CPMapTemplate, shouldShowNotificationFor: CarPlay.CPNavigationAlert): Swift.Bool;
    /**
     * Tells the delegate that the panning interface is visible on the map.
     * @paramLabel _
     */
    mapTemplateDidShowPanningInterface<CPMapTemplateDelegate>(param1: CarPlay.CPMapTemplate): void;
    /**
     * Tells the delegate that the panning interface will disappear from the map.
     * @paramLabel _
     */
    mapTemplateWillDismissPanningInterface<CPMapTemplateDelegate>(param1: CarPlay.CPMapTemplate): void;
    /**
     * Tells the delegate that the panning interface is no longer visible on the map.
     * @paramLabel _
     */
    mapTemplateDidDismissPanningInterface<CPMapTemplateDelegate>(param1: CarPlay.CPMapTemplate): void;
    /**
     * Tells the delegate that the pan gesture changed.
     * @paramLabel _
     * @paramLabel panBeganWith
     */
    mapTemplate<CPMapTemplateDelegate>(param1: CarPlay.CPMapTemplate, panBeganWith: CarPlay.CPMapTemplate.PanDirection): void;
    /**
     * Tells the delegate that the pan gesture changed.
     * @paramLabel _
     * @paramLabel panEndedWith
     */
    mapTemplate<CPMapTemplateDelegate>(param1: CarPlay.CPMapTemplate, panEndedWith: CarPlay.CPMapTemplate.PanDirection): void;
    /**
     * Tells the delegate that the pan gesture changed.
     * @paramLabel _
     * @paramLabel panWith
     */
    mapTemplate<CPMapTemplateDelegate>(param1: CarPlay.CPMapTemplate, panWith: CarPlay.CPMapTemplate.PanDirection): void;
    /**
     * Tells the delegate that the pan gesture has started.
     * @paramLabel _
     */
    mapTemplateDidBeginPanGesture<CPMapTemplateDelegate>(param1: CarPlay.CPMapTemplate): void;
    /**
     * Tells the delegate that the pan gesture changed.
     * @paramLabel _
     * @paramLabel didUpdatePanGestureWithTranslation
     * @paramLabel velocity
     */
    mapTemplate<CPMapTemplateDelegate>(param1: CarPlay.CPMapTemplate, didUpdatePanGestureWithTranslation: CoreFoundation.CGPoint, velocity: CoreFoundation.CGPoint): void;
    /**
     * Tells the delegate that the pan gesture changed.
     * @paramLabel _
     * @paramLabel didEndPanGestureWithVelocity
     */
    mapTemplate<CPMapTemplateDelegate>(param1: CarPlay.CPMapTemplate, didEndPanGestureWithVelocity: CoreFoundation.CGPoint): void;
    /**
     * Tells the delegate that the pan gesture changed.
     * @paramLabel _
     * @paramLabel willShow
     */
    mapTemplate<CPMapTemplateDelegate>(param1: CarPlay.CPMapTemplate, willShow: CarPlay.CPNavigationAlert): void;
    /**
     * Tells the delegate that the pan gesture changed.
     * @paramLabel _
     * @paramLabel didShow
     */
    mapTemplate<CPMapTemplateDelegate>(param1: CarPlay.CPMapTemplate, didShow: CarPlay.CPNavigationAlert): void;
    /**
     * Tells the delegate that the pan gesture changed.
     * @paramLabel _
     * @paramLabel willDismiss
     * @paramLabel dismissalContext
     */
    mapTemplate<CPMapTemplateDelegate>(param1: CarPlay.CPMapTemplate, willDismiss: CarPlay.CPNavigationAlert, dismissalContext: CarPlay.CPNavigationAlert.DismissalContext): void;
    /**
     * Tells the delegate that the pan gesture changed.
     * @paramLabel _
     * @paramLabel didDismiss
     * @paramLabel dismissalContext
     */
    mapTemplate<CPMapTemplateDelegate>(param1: CarPlay.CPMapTemplate, didDismiss: CarPlay.CPNavigationAlert, dismissalContext: CarPlay.CPNavigationAlert.DismissalContext): void;
    /**
     * Tells the delegate that the pan gesture changed.
     * @paramLabel _
     * @paramLabel selectedPreviewFor
     * @paramLabel using
     */
    mapTemplate<CPMapTemplateDelegate>(param1: CarPlay.CPMapTemplate, selectedPreviewFor: CarPlay.CPTrip, using: CarPlay.CPRouteChoice): void;
    /**
     * Tells the delegate that the pan gesture changed.
     * @paramLabel _
     * @paramLabel startedTrip
     * @paramLabel using
     */
    mapTemplate<CPMapTemplateDelegate>(param1: CarPlay.CPMapTemplate, startedTrip: CarPlay.CPTrip, using: CarPlay.CPRouteChoice): void;
    /**
     * Tells the delegate that the system canceled the navigation.
     * @paramLabel _
     */
    mapTemplateDidCancelNavigation<CPMapTemplateDelegate>(param1: CarPlay.CPMapTemplate): void;
    /**
     * Tells the delegate that the pan gesture changed.
     * @paramLabel _
     * @paramLabel displayStyleFor
     */
    mapTemplate<CPMapTemplateDelegate>(param1: CarPlay.CPMapTemplate, displayStyleFor: CarPlay.CPManeuver): CarPlay.CPManeuverDisplayStyle;
}