import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * The interface for querying a drop session about its state and associated drag items.
 */
export interface UIDropSession<UIDropSession> extends ProgressReporting, NSObjectProtocol, UIDragDropSession{
    /**
     * The drag session that corresponds to this drop session, for in-app drag activities.
     */
    localDragSession: UIKit.UIDragSession
    /**
     * The drop-progress indicator style associated with the drop session.
     */
    progressIndicatorStyle: UIKit.UIDropSessionProgressIndicatorStyle
    /**
     * Creates and loads a new instance of the specified class for each drag item in the session.
     * @paramLabel ofClass
     * @paramLabel completion
     */
    loadObjects<UIDropSession>(ofClass: Foundation.NSItemProviderReading.Type, completion: (param0: (Foundation.NSItemProviderReading[]))=> void): Foundation.Progress;
    /**
     * Creates and loads a new instance of the specified class for each drag item in the session.
     * @paramLabel ofClass
     * @paramLabel completion
     */
    loadObjects<UIDropSession, T, T._ObjectiveCType>(ofClass: T, completion: (param0: (T[]))=> void): Foundation.Progress;
}