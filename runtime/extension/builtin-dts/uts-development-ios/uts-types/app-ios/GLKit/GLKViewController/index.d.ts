import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as GLKit from 'GLKit';

/**
 * A view controller that manages an OpenGL ES rendering loop.
 */
export class GLKViewController extends UIKit.UIViewController{
    /**
     * The view controller’s delegate.
     */
    delegate: GLKit.GLKViewControllerDelegate
    /**
     * The rate you want the view controller to call the view to update the contents of the view.
     */
    preferredFramesPerSecond: Swift.Int
    /**
     * The actual rate that the view controller attempts to call the view to update its contents.
     */
    framesPerSecond: Swift.Int
    /**
     * A Boolean value that indicates whether the rendering loop is paused.
     */
    isPaused: Swift.Bool
    /**
     * The number of frame updates that have been sent by the view controller since it was created.
     */
    framesDisplayed: Swift.Int
    /**
     * The amount of time that has passed since first time the view controller resumed sending update events.
     */
    timeSinceFirstResume: Swift.Double
    /**
     * The amount of time that has passed since the last time the view controller resumed sending update events.
     */
    timeSinceLastResume: Swift.Double
    /**
     * The amount of time that has passed since the last time the view controller called the delegate’s 
 method.
     */
    timeSinceLastUpdate: Swift.Double
    /**
     * The amount of time that has passed since the last time the view controller called the view’s 
 method.
     */
    timeSinceLastDraw: Swift.Double
    /**
     * A Boolean value that indicates whether the view controller automatically pauses the rendering loop when the application resigns the active state.
     */
    pauseOnWillResignActive: Swift.Bool
    /**
     * A Boolean value that indicates whether the view controller automatically resumes the rendering loop when the application becomes active.
     */
    resumeOnDidBecomeActive: Swift.Bool
    /**
     * @paramLabel nibName
     * @paramLabel bundle
     */
    constructor(nibName: Swift.String, bundle: Foundation.Bundle);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}