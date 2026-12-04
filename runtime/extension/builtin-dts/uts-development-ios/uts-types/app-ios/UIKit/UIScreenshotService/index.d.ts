import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';

/**
 * An object that coordinates the creation of PDF screenshots of an app’s content.
 */
export class UIScreenshotService extends ObjectiveC.NSObject{
    /**
     * The custom object you use to provide PDF data for a screenshot.
     */
    delegate: UIKit.UIScreenshotServiceDelegate
    /**
     * The window scene that contains the windows to capture in your PDF data.
     */
    windowScene: UIKit.UIWindowScene
}