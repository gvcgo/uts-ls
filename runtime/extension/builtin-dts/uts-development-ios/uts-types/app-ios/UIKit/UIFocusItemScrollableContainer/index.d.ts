import * as CoreFoundation from 'CoreFoundation';

/**
 * A type of focus item container that supports automatic scrolling of focusable content.
 */
export interface UIFocusItemScrollableContainer<UIFocusItemScrollableContainer> extends UIFocusItemContainer, NSObjectProtocol{
    /**
     * The current content offset for the scrollable container.
     */
    contentOffset: CoreFoundation.CGPoint
    /**
     * The total size of the content contained by this container.
     */
    contentSize: CoreFoundation.CGSize
    /**
     * The visible size of the scrollable container.
     */
    visibleSize: CoreFoundation.CGSize
}