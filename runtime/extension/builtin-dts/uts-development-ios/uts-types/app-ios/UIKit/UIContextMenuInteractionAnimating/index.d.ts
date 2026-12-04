import * as UIKit from 'UIKit';

/**
 * Methods adopted by system-supplied animator objects when interacting with context menus.
 */
export interface UIContextMenuInteractionAnimating<UIContextMenuInteractionAnimating> extends NSObjectProtocol{
    /**
     * The current preview view controller.
     */
    previewViewController: UIKit.UIViewController
    /**
     * Adds the specified animation block to the animator.
     * @paramLabel _
     */
    addAnimations<UIContextMenuInteractionAnimating>(param1: (param0: void)=> void): void;
    /**
     * Adds the specified completion block to the animator.
     * @paramLabel _
     */
    addCompletion<UIContextMenuInteractionAnimating>(param1: (param0: void)=> void): void;
}