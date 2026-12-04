import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';

/**
 * Methods that provide the location of a cell in a table.
 */
export interface UIAccessibilityContainerDataTableCell<UIAccessibilityContainerDataTableCell> extends NSObjectProtocol{
    /**
     * Returns the visible range of rows.
     */
    accessibilityRowRange<UIAccessibilityContainerDataTableCell>(): Foundation._NSRange;
    /**
     * Returns the columns spanned by the cell. 
     */
    accessibilityColumnRange<UIAccessibilityContainerDataTableCell>(): Foundation._NSRange;
}