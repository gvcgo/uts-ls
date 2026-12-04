import * as UIKit from 'UIKit';

/**
 * A set of optional methods for receiving messages about the user’s interaction with the font picker.
 */
export interface UIFontPickerViewControllerDelegate<UIFontPickerViewControllerDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate that the user dismissed the font picker without selecting a font.
     * @paramLabel _
     */
    fontPickerViewControllerDidCancel<UIFontPickerViewControllerDelegate>(param1: UIKit.UIFontPickerViewController): void;
    /**
     * Tells the delegate that the user has selected a font.
     * @paramLabel _
     */
    fontPickerViewControllerDidPickFont<UIFontPickerViewControllerDelegate>(param1: UIKit.UIFontPickerViewController): void;
}