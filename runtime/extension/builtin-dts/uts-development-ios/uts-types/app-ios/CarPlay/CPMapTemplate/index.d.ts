export * from "./PanDirection"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CarPlay from 'CarPlay';
import * as UIKit from 'UIKit';

/**
 * A template that displays a navigation overlay that your app draws on the map.
 */
export class CPMapTemplate extends CarPlay.CPTemplate{
    /**
     * The background color the map template uses when displaying guidance.
     */
    guidanceBackgroundColor: UIKit.UIColor
    /**
     * The style that the map template uses when displaying trip estimates during active nagivation.
     */
    tripEstimateStyle: CarPlay.CPTripEstimateStyle
    /**
     * An array of map buttons on the trailing bottom corner of the map template.
     */
    mapButtons: CarPlay.CPMapButton[]
    /**
     * Displays the previews for a collection of trips, with a single selected trip.
     * @paramLabel _
     * @paramLabel textConfiguration
     */
    showTripPreviews(param1: CarPlay.CPTrip[], textConfiguration: CarPlay.CPTripPreviewTextConfiguration): void;
    /**
     * Displays the previews for a collection of trips, with a single selected trip.
     * @paramLabel _
     * @paramLabel selectedTrip
     * @paramLabel textConfiguration
     */
    showTripPreviews(param1: CarPlay.CPTrip[], selectedTrip: CarPlay.CPTrip, textConfiguration: CarPlay.CPTripPreviewTextConfiguration): void;
    /**
     * Displays the route choices for a single trip.
     * @paramLabel for
     * @paramLabel textConfiguration
     */
    showRouteChoicesPreview(_for: CarPlay.CPTrip, textConfiguration: CarPlay.CPTripPreviewTextConfiguration): void;
    /**
     * Hides the display of trip previews.
     */
    hideTripPreviews(): void;
    /**
     * Updates travel estimates, such as arrival time and the remaining time and distance for a trip.
     * @paramLabel _
     * @paramLabel for
     */
    updateEstimates(param1: CarPlay.CPTravelEstimates, _for: CarPlay.CPTrip): void;
    /**
     * Updates travel estimates, such as arrival time and the remaining time and distance for a trip, with the specified time-remaining color.
     * @paramLabel _
     * @paramLabel for
     * @paramLabel with
     */
    update(param1: CarPlay.CPTravelEstimates, _for: CarPlay.CPTrip, _with: CarPlay.CPTimeRemainingColor): void;
    /**
     * Begins navigational guidance for a trip.
     * @paramLabel for
     */
    startNavigationSession(_for: CarPlay.CPTrip): CarPlay.CPNavigationSession;
    /**
     * A Boolean value that indicates whether the template should automatically hide the navigation bar.
     */
    automaticallyHidesNavigationBar: Swift.Bool
    /**
     * A Boolean value that tells the system to hide the map buttons when hiding the navigation bar.
     */
    hidesButtonsWithNavigationBar: Swift.Bool
    /**
     * The object that serves as the delegate of the map template.
     */
    mapDelegate: CarPlay.CPMapTemplateDelegate
    /**
     * Shows the panning interface on the map.
     * @paramLabel animated
     */
    showPanningInterface(animated: Swift.Bool): void;
    /**
     * Dismisses the panning interface.
     * @paramLabel animated
     */
    dismissPanningInterface(animated: Swift.Bool): void;
    /**
     * A Boolean value that indicates whether the map template is displaying the panning interface.
     */
    isPanningInterfaceVisible: Swift.Bool
    /**
     * The visible navigation alert.
     */
    currentNavigationAlert: CarPlay.CPNavigationAlert
    /**
     * Displays a navigation alert on the map template.
     * @paramLabel navigationAlert
     * @paramLabel animated
     */
    present(navigationAlert: CarPlay.CPNavigationAlert, animated: Swift.Bool): void;
    /**
     * Tells the map template to dismiss the visable navigation alert.
     * @paramLabel animated
     * @paramLabel completion
     */
    dismissNavigationAlert(animated: Swift.Bool, completion: (param0: (Swift.Bool))=> void): void;
    /**
     * Tells the map template to dismiss the visable navigation alert.
     * @paramLabel animated
     */
    dismissNavigationAlert(animated: Swift.Bool): Swift.Bool;
    constructor();
}