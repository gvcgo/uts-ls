import * as UIKit from 'UIKit';

/**
 * An interface for handling pointer movements within the interaction’s view.
 */
export interface UIPointerInteractionDelegate<UIPointerInteractionDelegate> extends NSObjectProtocol{
    /**
     * Informs the delegate when the pointer exits a given region.
     * @paramLabel _
     * @paramLabel regionFor
     * @paramLabel defaultRegion
     */
    pointerInteraction<UIPointerInteractionDelegate>(param1: UIKit.UIPointerInteraction, regionFor: UIKit.UIPointerRegionRequest, defaultRegion: UIKit.UIPointerRegion): UIKit.UIPointerRegion;
    /**
     * Informs the delegate when the pointer exits a given region.
     * @paramLabel _
     * @paramLabel styleFor
     */
    pointerInteraction<UIPointerInteractionDelegate>(param1: UIKit.UIPointerInteraction, styleFor: UIKit.UIPointerRegion): UIKit.UIPointerStyle;
    /**
     * Informs the delegate when the pointer exits a given region.
     * @paramLabel _
     * @paramLabel willEnter
     * @paramLabel animator
     */
    pointerInteraction<UIPointerInteractionDelegate>(param1: UIKit.UIPointerInteraction, willEnter: UIKit.UIPointerRegion, animator: UIKit.UIPointerInteractionAnimating): void;
    /**
     * Informs the delegate when the pointer exits a given region.
     * @paramLabel _
     * @paramLabel willExit
     * @paramLabel animator
     */
    pointerInteraction<UIPointerInteractionDelegate>(param1: UIKit.UIPointerInteraction, willExit: UIKit.UIPointerRegion, animator: UIKit.UIPointerInteractionAnimating): void;
}