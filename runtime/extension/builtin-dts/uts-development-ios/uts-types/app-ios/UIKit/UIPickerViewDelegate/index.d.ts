import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';
import * as CoreGraphics from 'CoreGraphics';

/**
 * The interface for a picker view’s delegate.
 */
export interface UIPickerViewDelegate<UIPickerViewDelegate> extends NSObjectProtocol{
    /**
     * Called by the picker view when the user selects a row in a component.
     * @paramLabel _
     * @paramLabel widthForComponent
     */
    pickerView<UIPickerViewDelegate>(param1: UIKit.UIPickerView, widthForComponent: Swift.Int): CoreGraphics.CGFloat;
    /**
     * Called by the picker view when the user selects a row in a component.
     * @paramLabel _
     * @paramLabel rowHeightForComponent
     */
    pickerView<UIPickerViewDelegate>(param1: UIKit.UIPickerView, rowHeightForComponent: Swift.Int): CoreGraphics.CGFloat;
    /**
     * Called by the picker view when the user selects a row in a component.
     * @paramLabel _
     * @paramLabel titleForRow
     * @paramLabel forComponent
     */
    pickerView<UIPickerViewDelegate>(param1: UIKit.UIPickerView, titleForRow: Swift.Int, forComponent: Swift.Int): Swift.String;
    /**
     * Called by the picker view when the user selects a row in a component.
     * @paramLabel _
     * @paramLabel attributedTitleForRow
     * @paramLabel forComponent
     */
    pickerView<UIPickerViewDelegate>(param1: UIKit.UIPickerView, attributedTitleForRow: Swift.Int, forComponent: Swift.Int): Foundation.NSAttributedString;
    /**
     * Called by the picker view when the user selects a row in a component.
     * @paramLabel _
     * @paramLabel viewForRow
     * @paramLabel forComponent
     * @paramLabel reusing
     */
    pickerView<UIPickerViewDelegate>(param1: UIKit.UIPickerView, viewForRow: Swift.Int, forComponent: Swift.Int, reusing: UIKit.UIView): UIKit.UIView;
    /**
     * Called by the picker view when the user selects a row in a component.
     * @paramLabel _
     * @paramLabel didSelectRow
     * @paramLabel inComponent
     */
    pickerView<UIPickerViewDelegate>(param1: UIKit.UIPickerView, didSelectRow: Swift.Int, inComponent: Swift.Int): void;
}