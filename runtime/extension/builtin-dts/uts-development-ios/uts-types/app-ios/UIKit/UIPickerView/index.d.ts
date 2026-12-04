import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * A view that uses a spinning-wheel or slot-machine metaphor to show one or more sets of values.
 */
export class UIPickerView extends UIKit.UIView{
    /**
     * The data source for the picker view.
     */
    dataSource: UIKit.UIPickerViewDataSource
    /**
     * The delegate for the picker view.
     */
    delegate: UIKit.UIPickerViewDelegate
    /**
     * A Boolean value that determines whether the selection indicator is displayed.
     */
    showsSelectionIndicator: Swift.Bool
    /**
     * The number of components for the picker view.
     */
    numberOfComponents: Swift.Int
    /**
     * Returns the number of rows for a component.
     * @paramLabel inComponent
     */
    numberOfRows(inComponent: Swift.Int): Swift.Int;
    /**
     * Returns the size of a row for a component.
     * @paramLabel forComponent
     */
    rowSize(forComponent: Swift.Int): CoreFoundation.CGSize;
    /**
     * Returns the view used by the picker view for a given row and component.
     * @paramLabel forRow
     * @paramLabel forComponent
     */
    view(forRow: Swift.Int, forComponent: Swift.Int): UIKit.UIView;
    /**
     * Reloads all components of the picker view.
     */
    reloadAllComponents(): void;
    /**
     * Reloads a particular component of the picker view.
     * @paramLabel _
     */
    reloadComponent(param1: Swift.Int): void;
    /**
     * Selects a row in a specified component of the picker view.
     * @paramLabel _
     * @paramLabel inComponent
     * @paramLabel animated
     */
    selectRow(param1: Swift.Int, inComponent: Swift.Int, animated: Swift.Bool): void;
    /**
     * Returns the index of the selected row in a given component.
     * @paramLabel inComponent
     */
    selectedRow(inComponent: Swift.Int): Swift.Int;
    /**
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}