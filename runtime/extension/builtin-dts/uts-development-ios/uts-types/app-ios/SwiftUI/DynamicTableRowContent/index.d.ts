import * as Foundation from 'Foundation';
import * as UniformTypeIdentifiers from 'UniformTypeIdentifiers';
import * as CoreTransferable from 'CoreTransferable';
import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';
import * as Self from 'Self';

export interface DynamicTableRowContent<DynamicTableRowContent, Self.Data> extends TableRowContent{
    data: Self.Data
    /**
     * @paramLabel for
     * @paramLabel action
     */
    dropDestination<DynamicTableRowContent, T>(_for: T, action: (param0: [Swift.Int, T[]])=> void): SwiftUI.ModifiedContent<DynamicTableRowContent, SwiftUI.OnInsertTableRowModifier>;
    /**
     * @paramLabel of
     * @paramLabel perform
     */
    onInsert<DynamicTableRowContent>(of: UniformTypeIdentifiers.UTType[], perform: (param0: [Swift.Int, Foundation.NSItemProvider[]])=> void): SwiftUI.ModifiedContent<DynamicTableRowContent, SwiftUI.OnInsertTableRowModifier>;
}