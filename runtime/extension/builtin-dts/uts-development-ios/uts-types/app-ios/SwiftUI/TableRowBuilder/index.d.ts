import * as SwiftUI from 'SwiftUI';

export class TableRowBuilder<Value>{
    /**
     * @paramLabel _
     */
    static buildBlock<Value = C.TableRowValue, C>(param1: C): C;
    /**
     * @paramLabel _
     */
    static buildIf<Value = C.TableRowValue, C>(param1: C): C;
    /**
     * @paramLabel first
     */
    static buildEither<Value = T.TableRowValue, T, F>(first: T): SwiftUI._ConditionalContent<T, F>;
    /**
     * @paramLabel second
     */
    static buildEither<Value = T.TableRowValue, T, F>(second: F): SwiftUI._ConditionalContent<T, F>;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static buildBlock<Value = C0.TableRowValue, C0, C1>(param1: C0, param2: C1): SwiftUI.TupleTableRowContent<Value>;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    static buildBlock<Value = C0.TableRowValue, C0, C1, C2>(param1: C0, param2: C1, param3: C2): SwiftUI.TupleTableRowContent<Value>;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    static buildBlock<Value = C0.TableRowValue, C0, C1, C2, C3>(param1: C0, param2: C1, param3: C2, param4: C3): SwiftUI.TupleTableRowContent<Value>;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    static buildBlock<Value = C0.TableRowValue, C0, C1, C2, C3, C4>(param1: C0, param2: C1, param3: C2, param4: C3, param5: C4): SwiftUI.TupleTableRowContent<Value>;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    static buildBlock<Value = C0.TableRowValue, C0, C1, C2, C3, C4, C5>(param1: C0, param2: C1, param3: C2, param4: C3, param5: C4, param6: C5): SwiftUI.TupleTableRowContent<Value>;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    static buildBlock<Value = C0.TableRowValue, C0, C1, C2, C3, C4, C5, C6>(param1: C0, param2: C1, param3: C2, param4: C3, param5: C4, param6: C5, param7: C6): SwiftUI.TupleTableRowContent<Value>;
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
    static buildBlock<Value = C0.TableRowValue, C0, C1, C2, C3, C4, C5, C6, C7>(param1: C0, param2: C1, param3: C2, param4: C3, param5: C4, param6: C5, param7: C6, param8: C7): SwiftUI.TupleTableRowContent<Value>;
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
    static buildBlock<Value = C0.TableRowValue, C0, C1, C2, C3, C4, C5, C6, C7, C8>(param1: C0, param2: C1, param3: C2, param4: C3, param5: C4, param6: C5, param7: C6, param8: C7, param9: C8): SwiftUI.TupleTableRowContent<Value>;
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
    static buildBlock<Value = C0.TableRowValue, C0, C1, C2, C3, C4, C5, C6, C7, C8, C9>(param1: C0, param2: C1, param3: C2, param4: C3, param5: C4, param6: C5, param7: C6, param8: C7, param9: C8, param10: C9): SwiftUI.TupleTableRowContent<Value>;
}