import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * Methods that convey information about the contents of a table.
 */
export interface UIAccessibilityContainerDataTable<UIAccessibilityContainerDataTable> extends NSObjectProtocol{
    /**
     * Returns the accessibility element for the specified cell.
     * @paramLabel forRow
     * @paramLabel column
     */
    accessibilityDataTableCellElement<UIAccessibilityContainerDataTable>(forRow: Swift.Int, column: Swift.Int): UIKit.UIAccessibilityContainerDataTableCell;
    /**
     * Returns the total number of rows in the table. 
     */
    accessibilityRowCount<UIAccessibilityContainerDataTable>(): Swift.Int;
    /**
     * Returns the total number of columns in the table.
     */
    accessibilityColumnCount<UIAccessibilityContainerDataTable>(): Swift.Int;
    /**
     * Returns the accessibility element for the specified row header.
     * @paramLabel forRow
     */
    accessibilityHeaderElements<UIAccessibilityContainerDataTable>(forRow: Swift.Int): UIKit.UIAccessibilityContainerDataTableCell[];
    /**
     * Returns the accessibility element for the specified row header.
     * @paramLabel forColumn
     */
    accessibilityHeaderElements<UIAccessibilityContainerDataTable>(forColumn: Swift.Int): UIKit.UIAccessibilityContainerDataTableCell[];
}