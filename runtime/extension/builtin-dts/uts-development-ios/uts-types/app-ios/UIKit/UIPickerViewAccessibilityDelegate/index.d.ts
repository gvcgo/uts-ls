import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * A set of methods you can implement to provide accessibility information for individual components of a picker view.
 */
export interface UIPickerViewAccessibilityDelegate<UIPickerViewAccessibilityDelegate> extends UIPickerViewDelegate, NSObjectProtocol{
    /**
     * Returns an attributed string that describes the result of performing an action on the specified component.
     * @paramLabel _
     * @paramLabel accessibilityLabelForComponent
     */
    pickerView<UIPickerViewAccessibilityDelegate>(param1: UIKit.UIPickerView, accessibilityLabelForComponent: Swift.Int): Swift.String;
    /**
     * Returns an attributed string that describes the result of performing an action on the specified component.
     * @paramLabel _
     * @paramLabel accessibilityHintForComponent
     */
    pickerView<UIPickerViewAccessibilityDelegate>(param1: UIKit.UIPickerView, accessibilityHintForComponent: Swift.Int): Swift.String;
    /**
     * Returns an attributed string that describes the result of performing an action on the specified component.
     * @paramLabel _
     * @paramLabel accessibilityUserInputLabelsForComponent
     */
    pickerView<UIPickerViewAccessibilityDelegate>(param1: UIKit.UIPickerView, accessibilityUserInputLabelsForComponent: Swift.Int): Swift.String[];
    /**
     * Returns an attributed string that describes the result of performing an action on the specified component.
     * @paramLabel _
     * @paramLabel accessibilityAttributedLabelForComponent
     */
    pickerView<UIPickerViewAccessibilityDelegate>(param1: UIKit.UIPickerView, accessibilityAttributedLabelForComponent: Swift.Int): Foundation.NSAttributedString;
    /**
     * Returns an attributed string that describes the result of performing an action on the specified component.
     * @paramLabel _
     * @paramLabel accessibilityAttributedHintForComponent
     */
    pickerView<UIPickerViewAccessibilityDelegate>(param1: UIKit.UIPickerView, accessibilityAttributedHintForComponent: Swift.Int): Foundation.NSAttributedString;
    /**
     * Returns an attributed string that describes the result of performing an action on the specified component.
     * @paramLabel _
     * @paramLabel accessibilityAttributedUserInputLabelsForComponent
     */
    pickerView<UIPickerViewAccessibilityDelegate>(param1: UIKit.UIPickerView, accessibilityAttributedUserInputLabelsForComponent: Swift.Int): Foundation.NSAttributedString[];
}