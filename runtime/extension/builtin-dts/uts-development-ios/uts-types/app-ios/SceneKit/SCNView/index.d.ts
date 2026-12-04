export * from "./Option"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as OpenGLES from 'OpenGLES';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';
import * as SceneKit from 'SceneKit';

/**
 * A view for displaying 3D SceneKit content.
 */
export class SCNView extends UIKit.UIView{
    /**
     * Initializes and returns a newly allocated SceneKit view object with the specified frame rectangle and options.
     * @paramLabel frame
     * @paramLabel options
     */
    constructor(frame: CoreFoundation.CGRect, options: );
    /**
     * The scene to be displayed in the view.
     */
    scene: SceneKit.SCNScene
    /**
     * A Boolean value that determines whether the view always renders at its preferred frame rate or only when its visible content changes.
     */
    rendersContinuously: Swift.Bool
    /**
     * A Boolean value that determines whether the user can manipulate the current point of view that is used to render the scene. 
     */
    allowsCameraControl: Swift.Bool
    /**
     * The current configuration for the camera controller's event-handling behavior.
     */
    cameraControlConfiguration: SceneKit.SCNCameraControlConfiguration
    defaultCameraController: SceneKit.SCNCameraController
    /**
     * Renders the view’s scene into a new image object.
     */
    snapshot(): UIKit.UIImage;
    /**
     * Resumes playback of the view’s scene.
     * @paramLabel _
     */
    play(param1: any): void;
    /**
     * Pauses playback of the view’s scene.
     * @paramLabel _
     */
    pause(param1: any): void;
    /**
     * Stops playback of the view’s scene and resets the scene time to its start time.
     * @paramLabel _
     */
    stop(param1: any): void;
    /**
     * The animation frame rate that the view uses to render its scene.
     */
    preferredFramesPerSecond: Swift.Int
    /**
     * The OpenGL ES context that the view uses to render its contents.
     */
    eaglContext: OpenGLES.EAGLContext
    /**
     * The antialiasing mode used for rendering the view’s scene.
     */
    antialiasingMode: SceneKit.SCNAntialiasingMode
    /**
     * Initializes and returns a newly allocated SceneKit view object with the specified frame rectangle and options.
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * Initializes and returns a newly allocated SceneKit view object with the specified frame rectangle and options.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Initializes and returns a newly allocated SceneKit view object with the specified frame rectangle and options.
     */
    constructor();
}