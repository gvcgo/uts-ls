import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * A view controller that manages the system interface for trimming video frames and encoding a previously recorded movie.
 */
export class UIVideoEditorController extends UIKit.UINavigationController{
    /**
     * Returns a Boolean value indicating whether a video file can be edited.
     * @paramLabel atPath
     */
    static canEditVideo(atPath: Swift.String): Swift.Bool;
    /**
     * The video editor’s delegate object.
     */
    delegate: 
    /**
     * The filesystem path to the movie to be loaded by the video editor.
     */
    videoPath: Swift.String
    /**
     * The maximum duration, in seconds, permitted for trimmed movies saved by the video editor.
     */
    videoMaximumDuration: Swift.Double
    /**
     * The video quality to use when saving a trimmed movie.
     */
    videoQuality: UIKit.UIImagePickerController.QualityType
    /**
     * @paramLabel navigationBarClass
     * @paramLabel toolbarClass
     */
    constructor(navigationBarClass: Swift.AnyObject.Type, toolbarClass: Swift.AnyObject.Type);
    /**
     * @paramLabel rootViewController
     */
    constructor(rootViewController: UIKit.UIViewController);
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