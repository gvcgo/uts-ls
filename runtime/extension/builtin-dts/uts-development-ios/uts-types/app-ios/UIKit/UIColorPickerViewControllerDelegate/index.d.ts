import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * An interface that manages color picker activity.
 */
export interface UIColorPickerViewControllerDelegate<UIColorPickerViewControllerDelegate> extends NSObjectProtocol{
    /**
     * Informs the delegate when the user selects a color.
     * @paramLabel _
     */
    colorPickerViewControllerDidSelectColor<UIColorPickerViewControllerDelegate>(param1: UIKit.UIColorPickerViewController): void;
    /**
     * Informs the delegate when a person selects a color, indicating whether the update is part of a continuous user interaction.
     * @paramLabel _
     * @paramLabel didSelect
     * @paramLabel continuously
     */
    colorPickerViewController<UIColorPickerViewControllerDelegate>(param1: UIKit.UIColorPickerViewController, didSelect: UIKit.UIColor, continuously: Swift.Bool): void;
    /**
     * Informs the delegate that the user dismissed the view controller.
     * @paramLabel _
     */
    colorPickerViewControllerDidFinish<UIColorPickerViewControllerDelegate>(param1: UIKit.UIColorPickerViewController): void;
}