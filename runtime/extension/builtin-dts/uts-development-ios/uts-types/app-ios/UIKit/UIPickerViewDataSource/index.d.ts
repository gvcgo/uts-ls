import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * The interface for a picker view’s data source.
 */
export interface UIPickerViewDataSource<UIPickerViewDataSource> extends NSObjectProtocol{
    /**
     * Asks the data source for the number of components in the picker view.
     * @paramLabel in
     */
    numberOfComponents<UIPickerViewDataSource>(_in: UIKit.UIPickerView): Swift.Int;
    /**
     * Asks the data source for the number of rows for a specified component.
     * @paramLabel _
     * @paramLabel numberOfRowsInComponent
     */
    pickerView<UIPickerViewDataSource>(param1: UIKit.UIPickerView, numberOfRowsInComponent: Swift.Int): Swift.Int;
}