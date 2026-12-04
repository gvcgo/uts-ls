import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';

/**
 * A layout guide that automatically activates and deactivates layout constraints depending on its proximity to edges.
 */
export class UITrackingLayoutGuide extends UIKit.UILayoutGuide{
    /**
     * Configures the tracking layout guide to automatically activate and deactivate constraints when the guide is away from the given edge.
     * @paramLabel _
     * @paramLabel activeWhenNearEdge
     */
    setConstraints(param1: UIKit.NSLayoutConstraint[], activeWhenNearEdge: UIKit.NSDirectionalRectEdge): void;
    /**
     * Returns the constraints that the tracking layout guide activates when it’s away from the given edge, and deactivates when it’s near the edge.
     * @paramLabel activeWhenNearEdge
     */
    constraints(activeWhenNearEdge: UIKit.NSDirectionalRectEdge): UIKit.NSLayoutConstraint[];
    /**
     * Configures the tracking layout guide to automatically activate and deactivate constraints when the guide is away from the given edge.
     * @paramLabel _
     * @paramLabel activeWhenAwayFrom
     */
    setConstraints(param1: UIKit.NSLayoutConstraint[], activeWhenAwayFrom: UIKit.NSDirectionalRectEdge): void;
    /**
     * Returns the constraints that the tracking layout guide activates when it’s away from the given edge, and deactivates when it’s near the edge.
     * @paramLabel activeWhenAwayFrom
     */
    constraints(activeWhenAwayFrom: UIKit.NSDirectionalRectEdge): UIKit.NSLayoutConstraint[];
    /**
     * Stops the layout guide from tracking any constraints.
     */
    removeAllTrackedConstraints(): void;
    constructor();
}