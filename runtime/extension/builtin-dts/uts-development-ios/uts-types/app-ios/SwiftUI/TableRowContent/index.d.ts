import * as Foundation from 'Foundation';
import * as SwiftUI from 'SwiftUI';
import * as Self from 'Self';

export interface TableRowContent<Self.TableRowBody, Self.TableRowValue>{
    tableRowBody: Self.TableRowBody
    /**
     * @paramLabel menuItems
     */
    contextMenu<TableRowContent, M>(menuItems: (param0: void)=> M): SwiftUI.ModifiedContent<TableRowContent, SwiftUI._ContextMenuTableRowModifier>;
    /**
     * @paramLabel menuItems
     * @paramLabel preview
     */
    contextMenu<TableRowContent, M, P>(menuItems: (param0: void)=> M, preview: (param0: void)=> P): SwiftUI.ModifiedContent<TableRowContent, SwiftUI._ContextMenuPreviewTableRowModifier>;
    /**
     * @paramLabel _
     */
    itemProvider<TableRowContent>(param1: (param0: void)=> Foundation.NSItemProvider): SwiftUI.ModifiedContent<TableRowContent, SwiftUI.ItemProviderTableRowModifier>;
}