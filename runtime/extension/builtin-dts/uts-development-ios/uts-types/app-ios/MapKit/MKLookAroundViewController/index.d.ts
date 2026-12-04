import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as MapKit from 'MapKit';

/**
 * A class that manages the presentation and display of a LookAround view.
 */
export class MKLookAroundViewController extends UIKit.UIViewController{
    /**
     * Creates a new LookAround view controller with the specified scene.
     * @paramLabel scene
     */
    constructor(scene: MapKit.MKLookAroundScene);
    /**
     * Creates a new LookAround view controller with the specified scene.
     * @paramLabel nibName
     * @paramLabel bundle
     */
    constructor(nibName: Swift.String, bundle: Foundation.Bundle);
    /**
     * Creates a new LookAround view controller with the specified scene.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * An object you provide to receive events related to the user’s interaction with the LookAround view controller.
     */
    delegate: MapKit.MKLookAroundViewControllerDelegate
    /**
     * The LookAround scene.
     */
    scene: MapKit.MKLookAroundScene
    /**
     * A Boolean value that indicates whether the map’s navigation controls are visible.
     */
    isNavigationEnabled: Swift.Bool
    /**
     * A Boolean value that indicates whether the map display road labels.
     */
    showsRoadLabels: Swift.Bool
    /**
     * The filter used to determine the points of interest shown on the map.
     */
    pointOfInterestFilter: MapKit.MKPointOfInterestFilter
    /**
     * A value that indicates the badge’s position on the LookAround view.
     */
    badgePosition: MapKit.MKLookAroundBadgePosition
    /**
     * Creates a new LookAround view controller with the specified scene.
     */
    constructor();
}