export * from "./Goal"

import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as ARKit from 'ARKit';

/**
 * A view that displays standardized onboarding instructions to direct users toward a specific goal.
 */
export class ARCoachingOverlayView extends UIKit.UIView{
    /**
     * An object you supply that implements coaching event callbacks.
     */
    delegate: ARKit.ARCoachingOverlayViewDelegate
    /**
     * An object you designate that provides the current session. 
     */
    sessionProvider: ARKit.ARSessionProviding
    /**
     * The session this view uses to provide coaching. 
     */
    session: ARKit.ARSession
    /**
     * A field that indicates your app's tracking requirements. 
     */
    goal: ARKit.ARCoachingOverlayView.Goal
    /**
     * A flag that indicates whether the coaching view activates automatically, depending on the current session state. 
     */
    activatesAutomatically: Swift.Bool
    /**
     * A flag that indicates whether coaching is in progress. 
     */
    isActive: Swift.Bool
    /**
     * Controls whether coaching is in progress. 
     * @paramLabel _
     * @paramLabel animated
     */
    setActive(param1: Swift.Bool, animated: Swift.Bool): void;
    /**
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}