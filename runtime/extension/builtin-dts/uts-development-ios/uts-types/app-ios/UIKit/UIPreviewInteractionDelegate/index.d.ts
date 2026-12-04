import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';
import * as UIKit from 'UIKit';

/**
 * A set of methods for communicating the progress of a preview interaction.
 */
export interface UIPreviewInteractionDelegate<UIPreviewInteractionDelegate> extends NSObjectProtocol{
    /**
     * Informs the delegate of the preview interaction’s progress through the commit phase.
     * @paramLabel _
     * @paramLabel didUpdatePreviewTransition
     * @paramLabel ended
     */
    previewInteraction<UIPreviewInteractionDelegate>(param1: UIKit.UIPreviewInteraction, didUpdatePreviewTransition: CoreGraphics.CGFloat, ended: Swift.Bool): void;
    /**
     * Informs the delegate that the specified preview interaction was canceled.
     * @paramLabel _
     */
    previewInteractionDidCancel<UIPreviewInteractionDelegate>(param1: UIKit.UIPreviewInteraction): void;
    /**
     * Asks the delegate whether a preview interaction is allowed to begin.
     * @paramLabel _
     */
    previewInteractionShouldBegin<UIPreviewInteractionDelegate>(param1: UIKit.UIPreviewInteraction): Swift.Bool;
    /**
     * Informs the delegate of the preview interaction’s progress through the commit phase.
     * @paramLabel _
     * @paramLabel didUpdateCommitTransition
     * @paramLabel ended
     */
    previewInteraction<UIPreviewInteractionDelegate>(param1: UIKit.UIPreviewInteraction, didUpdateCommitTransition: CoreGraphics.CGFloat, ended: Swift.Bool): void;
}