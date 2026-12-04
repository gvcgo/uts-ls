import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * Methods for adding objects to your state restoration archives.
 */
export interface UIStateRestoring<UIStateRestoring> extends NSObjectProtocol{
    /**
     * The parent object used to scope the current object.
     */
    restorationParent: UIKit.UIStateRestoring
    /**
     * The class responsible for creating this object when restoring the app’s state.
     */
    objectRestorationClass: UIKit.UIObjectRestoration.Type
    /**
     * Encodes state-related information for the object.
     * @paramLabel with
     */
    encodeRestorableState<UIStateRestoring>(_with: Foundation.NSCoder): void;
    /**
     * Decodes and restores state-related information for the object.
     * @paramLabel with
     */
    decodeRestorableState<UIStateRestoring>(_with: Foundation.NSCoder): void;
    /**
     * Called after all objects have had a chance to decode their state.
     */
    applicationFinishedRestoringState<UIStateRestoring>(): void;
}