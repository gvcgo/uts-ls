import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

export class TableColumnBuilder<RowValue, Sort>{
    /**
     * @paramLabel _
     */
    static buildExpression<RowValue, Sort, Content, Label>(param1: SwiftUI.TableColumn<RowValue, Sort, Content, Label>): SwiftUI.TableColumn<RowValue, Sort, Content, Label>;
    /**
     * @paramLabel _
     */
    static buildExpression<RowValue, Sort, Content, Label>(param1: SwiftUI.TableColumn<RowValue, Swift.Never, Content, Label>): SwiftUI.TableColumn<RowValue, Swift.Never, Content, Label>;
    /**
     * @paramLabel _
     */
    static buildExpression<RowValue = Column.TableRowValue, Sort = Column.TableColumnSortComparator, Column>(param1: Column): Column;
    /**
     * @paramLabel _
     */
    static buildExpression<RowValue = Column.TableRowValue, Sort, Column>(param1: Column): Column;
    /**
     * @paramLabel _
     */
    static buildBlock<RowValue = Column.TableRowValue, Sort = Column.TableColumnSortComparator, Column>(param1: Column): Column;
    /**
     * @paramLabel _
     */
    static buildBlock<RowValue = Column.TableRowValue, Sort, Column>(param1: Column): Column;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static buildBlock<RowValue = C0.TableRowValue, Sort, C0, C1>(param1: C0, param2: C1): SwiftUI.TupleTableColumnContent<RowValue, Sort>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static buildBlock<RowValue = C0.TableRowValue, Sort, C0, C1>(param1: C0, param2: C1): SwiftUI.TupleTableColumnContent<RowValue, Swift.Never>;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    static buildBlock<RowValue = C0.TableRowValue, Sort, C0, C1, C2>(param1: C0, param2: C1, param3: C2): SwiftUI.TupleTableColumnContent<RowValue, Sort>;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    static buildBlock<RowValue = C0.TableRowValue, Sort, C0, C1, C2>(param1: C0, param2: C1, param3: C2): SwiftUI.TupleTableColumnContent<RowValue, Swift.Never>;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    static buildBlock<RowValue = C0.TableRowValue, Sort, C0, C1, C2, C3>(param1: C0, param2: C1, param3: C2, param4: C3): SwiftUI.TupleTableColumnContent<RowValue, Sort>;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    static buildBlock<RowValue = C0.TableRowValue, Sort, C0, C1, C2, C3>(param1: C0, param2: C1, param3: C2, param4: C3): SwiftUI.TupleTableColumnContent<RowValue, Swift.Never>;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    static buildBlock<RowValue = C0.TableRowValue, Sort, C0, C1, C2, C3, C4>(param1: C0, param2: C1, param3: C2, param4: C3, param5: C4): SwiftUI.TupleTableColumnContent<RowValue, Sort>;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    static buildBlock<RowValue = C0.TableRowValue, Sort, C0, C1, C2, C3, C4>(param1: C0, param2: C1, param3: C2, param4: C3, param5: C4): SwiftUI.TupleTableColumnContent<RowValue, Swift.Never>;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    static buildBlock<RowValue = C0.TableRowValue, Sort, C0, C1, C2, C3, C4, C5>(param1: C0, param2: C1, param3: C2, param4: C3, param5: C4, param6: C5): SwiftUI.TupleTableColumnContent<RowValue, Sort>;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    static buildBlock<RowValue = C0.TableRowValue, Sort, C0, C1, C2, C3, C4, C5>(param1: C0, param2: C1, param3: C2, param4: C3, param5: C4, param6: C5): SwiftUI.TupleTableColumnContent<RowValue, Swift.Never>;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    static buildBlock<RowValue = C0.TableRowValue, Sort, C0, C1, C2, C3, C4, C5, C6>(param1: C0, param2: C1, param3: C2, param4: C3, param5: C4, param6: C5, param7: C6): SwiftUI.TupleTableColumnContent<RowValue, Sort>;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    static buildBlock<RowValue = C0.TableRowValue, Sort, C0, C1, C2, C3, C4, C5, C6>(param1: C0, param2: C1, param3: C2, param4: C3, param5: C4, param6: C5, param7: C6): SwiftUI.TupleTableColumnContent<RowValue, Swift.Never>;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    static buildBlock<RowValue = C0.TableRowValue, Sort, C0, C1, C2, C3, C4, C5, C6, C7>(param1: C0, param2: C1, param3: C2, param4: C3, param5: C4, param6: C5, param7: C6, param8: C7): SwiftUI.TupleTableColumnContent<RowValue, Sort>;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    static buildBlock<RowValue = C0.TableRowValue, Sort, C0, C1, C2, C3, C4, C5, C6, C7>(param1: C0, param2: C1, param3: C2, param4: C3, param5: C4, param6: C5, param7: C6, param8: C7): SwiftUI.TupleTableColumnContent<RowValue, Swift.Never>;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    static buildBlock<RowValue = C0.TableRowValue, Sort, C0, C1, C2, C3, C4, C5, C6, C7, C8>(param1: C0, param2: C1, param3: C2, param4: C3, param5: C4, param6: C5, param7: C6, param8: C7, param9: C8): SwiftUI.TupleTableColumnContent<RowValue, Sort>;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    static buildBlock<RowValue = C0.TableRowValue, Sort, C0, C1, C2, C3, C4, C5, C6, C7, C8>(param1: C0, param2: C1, param3: C2, param4: C3, param5: C4, param6: C5, param7: C6, param8: C7, param9: C8): SwiftUI.TupleTableColumnContent<RowValue, Swift.Never>;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    static buildBlock<RowValue = C0.TableRowValue, Sort, C0, C1, C2, C3, C4, C5, C6, C7, C8, C9>(param1: C0, param2: C1, param3: C2, param4: C3, param5: C4, param6: C5, param7: C6, param8: C7, param9: C8, param10: C9): SwiftUI.TupleTableColumnContent<RowValue, Sort>;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    static buildBlock<RowValue = C0.TableRowValue, Sort, C0, C1, C2, C3, C4, C5, C6, C7, C8, C9>(param1: C0, param2: C1, param3: C2, param4: C3, param5: C4, param6: C5, param7: C6, param8: C7, param9: C8, param10: C9): SwiftUI.TupleTableColumnContent<RowValue, Swift.Never>;
}