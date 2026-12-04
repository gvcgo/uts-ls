import * as UIKit from 'UIKit';

/**
 * The interface an object implements to handle double taps the user makes on their Apple Pencil.
 */
export interface UIPencilInteractionDelegate<UIPencilInteractionDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate that the user double-tapped their Apple Pencil.
     * @paramLabel _
     */
    pencilInteractionDidTap<UIPencilInteractionDelegate>(param1: UIKit.UIPencilInteraction): void;
}