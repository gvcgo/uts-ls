import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as SwiftUI from 'SwiftUI';

export class Table<Value = Rows.TableRowValue, Rows, Columns>{
    /**
     * @paramLabel columns
     * @paramLabel rows
     */
    constructor<Value = Rows.TableRowValue, Rows, Columns>(columns: (param0: void)=> Columns, rows: (param0: void)=> Rows);
    /**
     * @paramLabel selection
     * @paramLabel columns
     * @paramLabel rows
     */
    constructor<Value = Rows.TableRowValue, Rows, Columns>(selection: SwiftUI.Binding, columns: (param0: void)=> Columns, rows: (param0: void)=> Rows);
    /**
     * @paramLabel selection
     * @paramLabel columns
     * @paramLabel rows
     */
    constructor<Value = Rows.TableRowValue, Rows, Columns>(selection: SwiftUI.Binding<Swift.Set>, columns: (param0: void)=> Columns, rows: (param0: void)=> Rows);
    /**
     * @paramLabel sortOrder
     * @paramLabel columns
     * @paramLabel rows
     */
    constructor<Value = Rows.TableRowValue, Rows, Columns, Sort>(sortOrder: SwiftUI.Binding, columns: (param0: void)=> Columns, rows: (param0: void)=> Rows);
    /**
     * @paramLabel selection
     * @paramLabel sortOrder
     * @paramLabel columns
     * @paramLabel rows
     */
    constructor<Value = Rows.TableRowValue, Rows, Columns, Sort>(selection: SwiftUI.Binding, sortOrder: SwiftUI.Binding, columns: (param0: void)=> Columns, rows: (param0: void)=> Rows);
    /**
     * @paramLabel selection
     * @paramLabel sortOrder
     * @paramLabel columns
     * @paramLabel rows
     */
    constructor<Value = Rows.TableRowValue, Rows, Columns, Sort>(selection: SwiftUI.Binding<Swift.Set>, sortOrder: SwiftUI.Binding, columns: (param0: void)=> Columns, rows: (param0: void)=> Rows);
    /**
     * @paramLabel _
     * @paramLabel columns
     */
    constructor<Value = Columns.TableRowValue, Rows = SwiftUI.TableForEachContent<Data>, Columns, Data>(param1: Data, columns: (param0: void)=> Columns);
    /**
     * @paramLabel _
     * @paramLabel selection
     * @paramLabel columns
     */
    constructor<Value = Columns.TableRowValue, Rows = SwiftUI.TableForEachContent<Data>, Columns, Data>(param1: Data, selection: SwiftUI.Binding, columns: (param0: void)=> Columns);
    /**
     * @paramLabel _
     * @paramLabel selection
     * @paramLabel columns
     */
    constructor<Value = Columns.TableRowValue, Rows = SwiftUI.TableForEachContent<Data>, Columns, Data>(param1: Data, selection: SwiftUI.Binding<Swift.Set>, columns: (param0: void)=> Columns);
    /**
     * @paramLabel _
     * @paramLabel sortOrder
     * @paramLabel columns
     */
    constructor<Value = Columns.TableRowValue, Rows = SwiftUI.TableForEachContent<Data>, Columns, Data, Sort>(param1: Data, sortOrder: SwiftUI.Binding, columns: (param0: void)=> Columns);
    /**
     * @paramLabel _
     * @paramLabel selection
     * @paramLabel sortOrder
     * @paramLabel columns
     */
    constructor<Value = Columns.TableRowValue, Rows = SwiftUI.TableForEachContent<Data>, Columns, Data, Sort>(param1: Data, selection: SwiftUI.Binding, sortOrder: SwiftUI.Binding, columns: (param0: void)=> Columns);
    /**
     * @paramLabel _
     * @paramLabel selection
     * @paramLabel sortOrder
     * @paramLabel columns
     */
    constructor<Value = Columns.TableRowValue, Rows = SwiftUI.TableForEachContent<Data>, Columns, Data, Sort>(param1: Data, selection: SwiftUI.Binding<Swift.Set>, sortOrder: SwiftUI.Binding, columns: (param0: void)=> Columns);
}