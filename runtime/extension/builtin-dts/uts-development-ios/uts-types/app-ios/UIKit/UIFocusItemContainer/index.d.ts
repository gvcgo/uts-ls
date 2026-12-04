import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';

/**
 * The container responsible for providing geometric context to focus items within a given focus environment.
 */
export interface UIFocusItemContainer<UIFocusItemContainer> extends NSObjectProtocol{
    /**
     * The coordinate space of the focus items contained in the focus item container.
     */
    coordinateSpace: UIKit.UICoordinateSpace
    /**
     * Retrieves all of the focus items within this container that intersect with the provided rectangle.
     * @paramLabel in
     */
    focusItems<UIFocusItemContainer>(_in: CoreFoundation.CGRect): UIKit.UIFocusItem[];
}