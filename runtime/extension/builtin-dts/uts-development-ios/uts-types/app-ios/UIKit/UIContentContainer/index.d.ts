import * as UIKit from 'UIKit';
import * as CoreFoundation from 'CoreFoundation';

/**
 * A set of methods for adapting the contents of your view controllers to size and trait changes. 
 */
export interface UIContentContainer<UIContentContainer> extends NSObjectProtocol{
    /**
     * The preferred size for the container’s content.
     */
    preferredContentSize: CoreFoundation.CGSize
    /**
     * Notifies an interested controller that the preferred content size of one of its children changed.
     * @paramLabel forChildContentContainer
     */
    preferredContentSizeDidChange<UIContentContainer>(forChildContentContainer: UIKit.UIContentContainer): void;
    /**
     * Notifies the container that a child view controller was resized using Auto Layout.
     * @paramLabel forChildContentContainer
     */
    systemLayoutFittingSizeDidChange<UIContentContainer>(forChildContentContainer: UIKit.UIContentContainer): void;
    /**
     * Returns the size of the specified child view controller’s content.
     * @paramLabel forChildContentContainer
     * @paramLabel withParentContainerSize
     */
    size<UIContentContainer>(forChildContentContainer: UIKit.UIContentContainer, withParentContainerSize: CoreFoundation.CGSize): CoreFoundation.CGSize;
    /**
     * Notifies the container that the size of its view is about to change.
     * @paramLabel to
     * @paramLabel with
     */
    viewWillTransition<UIContentContainer>(to: CoreFoundation.CGSize, _with: UIKit.UIViewControllerTransitionCoordinator): void;
    /**
     * Notifies the container that its trait collection changed.
     * @paramLabel to
     * @paramLabel with
     */
    willTransition<UIContentContainer>(to: UIKit.UITraitCollection, _with: UIKit.UIViewControllerTransitionCoordinator): void;
}