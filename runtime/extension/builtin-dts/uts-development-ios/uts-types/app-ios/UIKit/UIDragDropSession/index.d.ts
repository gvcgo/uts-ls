import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';

/**
 * The common interface for querying the state of both drag sessions and drop sessions.
 */
export interface UIDragDropSession<UIDragDropSession> extends NSObjectProtocol{
    /**
     * An array of drag items in the drag session or drop session.
     */
    items: UIKit.UIDragItem[]
    /**
     * Returns the geometrical location of the user’s drag activity within the specified view.
     * @paramLabel in
     */
    location<UIDragDropSession>(_in: UIKit.UIView): CoreFoundation.CGPoint;
    /**
     * A Boolean value that indicates whether the drag session permits moving drag items within the same app.
     */
    allowsMoveOperation: Swift.Bool
    /**
     * A Boolean value that indicates whether the drag session is confined to the app that started the drag activity.
     */
    isRestrictedToDraggingApplication: Swift.Bool
    /**
     * Returns a Boolean value that indicates whether at least one drag item in the session conforms to at least one of the specified UTIs.
     * @paramLabel toTypeIdentifiers
     */
    hasItemsConforming<UIDragDropSession>(toTypeIdentifiers: Swift.String[]): Swift.Bool;
    /**
     * Returns a Boolean value that indicates whether at least one drag item in the session can create an instance of the specified class.
     * @paramLabel ofClass
     */
    canLoadObjects<UIDragDropSession>(ofClass: Foundation.NSItemProviderReading.Type): Swift.Bool;
    /**
     * Returns a Boolean value that indicates whether at least one drag item in the session can create an instance of the specified class.
     * @paramLabel ofClass
     */
    canLoadObjects<UIDragDropSession, T, T._ObjectiveCType>(ofClass: T): Swift.Bool;
}