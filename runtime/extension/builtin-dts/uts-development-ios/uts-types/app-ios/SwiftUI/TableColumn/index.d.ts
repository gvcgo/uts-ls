import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

export class TableColumn<RowValue, Sort, Content, Label>{
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel content
     */
    constructor<RowValue, Sort = Foundation.KeyPathComparator<RowValue>, Content, Label = SwiftUI.Text, V>(param1: SwiftUI.LocalizedStringKey, value: Swift.KeyPath<RowValue, V>, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel content
     */
    constructor<RowValue, Sort = Foundation.KeyPathComparator<RowValue>, Content, Label = SwiftUI.Text, S, V>(param1: S, value: Swift.KeyPath<RowValue, V>, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel comparator
     * @paramLabel content
     */
    constructor<RowValue, Sort = Foundation.KeyPathComparator<RowValue>, Content, Label = SwiftUI.Text, V = C.Compared, C>(param1: SwiftUI.LocalizedStringKey, value: Swift.KeyPath<RowValue, V>, comparator: C, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel comparator
     * @paramLabel content
     */
    constructor<RowValue, Sort = Foundation.KeyPathComparator<RowValue>, Content, Label = SwiftUI.Text, S, V = C.Compared, C>(param1: S, value: Swift.KeyPath<RowValue, V>, comparator: C, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel comparator
     */
    constructor<RowValue, Sort = Foundation.KeyPathComparator<RowValue>, Content = SwiftUI.Text, Label = SwiftUI.Text>(param1: SwiftUI.LocalizedStringKey, value: Swift.KeyPath<RowValue, Swift.String>, comparator: Swift.String.StandardComparator);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel comparator
     */
    constructor<RowValue, Sort = Foundation.KeyPathComparator<RowValue>, Content = SwiftUI.Text, Label = SwiftUI.Text, S>(param1: S, value: Swift.KeyPath<RowValue, Swift.String>, comparator: Swift.String.StandardComparator);
    /**
     * @paramLabel _
     * @paramLabel sortUsing
     * @paramLabel content
     */
    constructor<RowValue = Sort.Compared, Sort, Content, Label = SwiftUI.Text>(param1: SwiftUI.LocalizedStringKey, sortUsing: Sort, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel sortUsing
     * @paramLabel content
     */
    constructor<RowValue = Sort.Compared, Sort, Content, Label = SwiftUI.Text, S>(param1: S, sortUsing: Sort, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel content
     */
    constructor<RowValue, Sort = Swift.Never, Content, Label = SwiftUI.Text>(param1: SwiftUI.LocalizedStringKey, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel content
     */
    constructor<RowValue, Sort = Swift.Never, Content, Label = SwiftUI.Text, S>(param1: S, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel value
     */
    constructor<RowValue, Sort = Swift.Never, Content = SwiftUI.Text, Label = SwiftUI.Text>(param1: SwiftUI.LocalizedStringKey, value: Swift.KeyPath<RowValue, Swift.String>);
    /**
     * @paramLabel _
     * @paramLabel value
     */
    constructor<RowValue, Sort = Swift.Never, Content = SwiftUI.Text, Label = SwiftUI.Text, S>(param1: S, value: Swift.KeyPath<RowValue, Swift.String>);
    /**
     * @paramLabel _
     */
    width<RowValue, Sort, Content, Label>(param1: CoreGraphics.CGFloat): SwiftUI.TableColumn<RowValue, Sort, Content, Label>;
    /**
     * @paramLabel min
     * @paramLabel ideal
     * @paramLabel max
     */
    width<RowValue, Sort, Content, Label>(min: CoreGraphics.CGFloat, ideal: CoreGraphics.CGFloat, max: CoreGraphics.CGFloat): SwiftUI.TableColumn<RowValue, Sort, Content, Label>;
    width<RowValue, Sort, Content, Label>(): SwiftUI.TableColumn<RowValue, Sort, Content, Label>;
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel content
     */
    constructor<RowValue, Sort = Foundation.SortDescriptor<RowValue>, Content, Label = SwiftUI.Text>(param1: SwiftUI.LocalizedStringKey, value: Swift.KeyPath<RowValue, Swift.Bool>, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel content
     */
    constructor<RowValue, Sort = Foundation.SortDescriptor<RowValue>, Content, Label = SwiftUI.Text, S>(param1: S, value: Swift.KeyPath<RowValue, Swift.Bool>, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel content
     */
    constructor<RowValue, Sort = Foundation.SortDescriptor<RowValue>, Content, Label = SwiftUI.Text>(param1: SwiftUI.LocalizedStringKey, value: Swift.KeyPath<RowValue>, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel content
     */
    constructor<RowValue, Sort = Foundation.SortDescriptor<RowValue>, Content, Label = SwiftUI.Text, S>(param1: S, value: Swift.KeyPath<RowValue>, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel content
     */
    constructor<RowValue, Sort = Foundation.SortDescriptor<RowValue>, Content, Label = SwiftUI.Text>(param1: SwiftUI.LocalizedStringKey, value: Swift.KeyPath<RowValue, Swift.Double>, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel content
     */
    constructor<RowValue, Sort = Foundation.SortDescriptor<RowValue>, Content, Label = SwiftUI.Text, S>(param1: S, value: Swift.KeyPath<RowValue, Swift.Double>, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel content
     */
    constructor<RowValue, Sort = Foundation.SortDescriptor<RowValue>, Content, Label = SwiftUI.Text>(param1: SwiftUI.LocalizedStringKey, value: Swift.KeyPath<RowValue>, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel content
     */
    constructor<RowValue, Sort = Foundation.SortDescriptor<RowValue>, Content, Label = SwiftUI.Text, S>(param1: S, value: Swift.KeyPath<RowValue>, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel content
     */
    constructor<RowValue, Sort = Foundation.SortDescriptor<RowValue>, Content, Label = SwiftUI.Text>(param1: SwiftUI.LocalizedStringKey, value: Swift.KeyPath<RowValue, Swift.Float>, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel content
     */
    constructor<RowValue, Sort = Foundation.SortDescriptor<RowValue>, Content, Label = SwiftUI.Text, S>(param1: S, value: Swift.KeyPath<RowValue, Swift.Float>, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel content
     */
    constructor<RowValue, Sort = Foundation.SortDescriptor<RowValue>, Content, Label = SwiftUI.Text>(param1: SwiftUI.LocalizedStringKey, value: Swift.KeyPath<RowValue>, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel content
     */
    constructor<RowValue, Sort = Foundation.SortDescriptor<RowValue>, Content, Label = SwiftUI.Text, S>(param1: S, value: Swift.KeyPath<RowValue>, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel content
     */
    constructor<RowValue, Sort = Foundation.SortDescriptor<RowValue>, Content, Label = SwiftUI.Text>(param1: SwiftUI.LocalizedStringKey, value: Swift.KeyPath<RowValue, Swift.Int8>, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel content
     */
    constructor<RowValue, Sort = Foundation.SortDescriptor<RowValue>, Content, Label = SwiftUI.Text, S>(param1: S, value: Swift.KeyPath<RowValue, Swift.Int8>, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel content
     */
    constructor<RowValue, Sort = Foundation.SortDescriptor<RowValue>, Content, Label = SwiftUI.Text>(param1: SwiftUI.LocalizedStringKey, value: Swift.KeyPath<RowValue>, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel content
     */
    constructor<RowValue, Sort = Foundation.SortDescriptor<RowValue>, Content, Label = SwiftUI.Text, S>(param1: S, value: Swift.KeyPath<RowValue>, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel content
     */
    constructor<RowValue, Sort = Foundation.SortDescriptor<RowValue>, Content, Label = SwiftUI.Text>(param1: SwiftUI.LocalizedStringKey, value: Swift.KeyPath<RowValue, Swift.Int16>, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel content
     */
    constructor<RowValue, Sort = Foundation.SortDescriptor<RowValue>, Content, Label = SwiftUI.Text, S>(param1: S, value: Swift.KeyPath<RowValue, Swift.Int16>, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel content
     */
    constructor<RowValue, Sort = Foundation.SortDescriptor<RowValue>, Content, Label = SwiftUI.Text>(param1: SwiftUI.LocalizedStringKey, value: Swift.KeyPath<RowValue>, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel content
     */
    constructor<RowValue, Sort = Foundation.SortDescriptor<RowValue>, Content, Label = SwiftUI.Text, S>(param1: S, value: Swift.KeyPath<RowValue>, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel content
     */
    constructor<RowValue, Sort = Foundation.SortDescriptor<RowValue>, Content, Label = SwiftUI.Text>(param1: SwiftUI.LocalizedStringKey, value: Swift.KeyPath<RowValue, Swift.Int32>, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel content
     */
    constructor<RowValue, Sort = Foundation.SortDescriptor<RowValue>, Content, Label = SwiftUI.Text, S>(param1: S, value: Swift.KeyPath<RowValue, Swift.Int32>, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel content
     */
    constructor<RowValue, Sort = Foundation.SortDescriptor<RowValue>, Content, Label = SwiftUI.Text>(param1: SwiftUI.LocalizedStringKey, value: Swift.KeyPath<RowValue>, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel content
     */
    constructor<RowValue, Sort = Foundation.SortDescriptor<RowValue>, Content, Label = SwiftUI.Text, S>(param1: S, value: Swift.KeyPath<RowValue>, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel content
     */
    constructor<RowValue, Sort = Foundation.SortDescriptor<RowValue>, Content, Label = SwiftUI.Text>(param1: SwiftUI.LocalizedStringKey, value: Swift.KeyPath<RowValue, Swift.Int64>, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel content
     */
    constructor<RowValue, Sort = Foundation.SortDescriptor<RowValue>, Content, Label = SwiftUI.Text, S>(param1: S, value: Swift.KeyPath<RowValue, Swift.Int64>, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel content
     */
    constructor<RowValue, Sort = Foundation.SortDescriptor<RowValue>, Content, Label = SwiftUI.Text>(param1: SwiftUI.LocalizedStringKey, value: Swift.KeyPath<RowValue>, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel content
     */
    constructor<RowValue, Sort = Foundation.SortDescriptor<RowValue>, Content, Label = SwiftUI.Text, S>(param1: S, value: Swift.KeyPath<RowValue>, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel content
     */
    constructor<RowValue, Sort = Foundation.SortDescriptor<RowValue>, Content, Label = SwiftUI.Text>(param1: SwiftUI.LocalizedStringKey, value: Swift.KeyPath<RowValue, Swift.Int>, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel content
     */
    constructor<RowValue, Sort = Foundation.SortDescriptor<RowValue>, Content, Label = SwiftUI.Text, S>(param1: S, value: Swift.KeyPath<RowValue, Swift.Int>, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel content
     */
    constructor<RowValue, Sort = Foundation.SortDescriptor<RowValue>, Content, Label = SwiftUI.Text>(param1: SwiftUI.LocalizedStringKey, value: Swift.KeyPath<RowValue>, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel content
     */
    constructor<RowValue, Sort = Foundation.SortDescriptor<RowValue>, Content, Label = SwiftUI.Text, S>(param1: S, value: Swift.KeyPath<RowValue>, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel content
     */
    constructor<RowValue, Sort = Foundation.SortDescriptor<RowValue>, Content, Label = SwiftUI.Text>(param1: SwiftUI.LocalizedStringKey, value: Swift.KeyPath<RowValue, Swift.UInt8>, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel content
     */
    constructor<RowValue, Sort = Foundation.SortDescriptor<RowValue>, Content, Label = SwiftUI.Text, S>(param1: S, value: Swift.KeyPath<RowValue, Swift.UInt8>, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel content
     */
    constructor<RowValue, Sort = Foundation.SortDescriptor<RowValue>, Content, Label = SwiftUI.Text>(param1: SwiftUI.LocalizedStringKey, value: Swift.KeyPath<RowValue>, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel content
     */
    constructor<RowValue, Sort = Foundation.SortDescriptor<RowValue>, Content, Label = SwiftUI.Text, S>(param1: S, value: Swift.KeyPath<RowValue>, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel content
     */
    constructor<RowValue, Sort = Foundation.SortDescriptor<RowValue>, Content, Label = SwiftUI.Text>(param1: SwiftUI.LocalizedStringKey, value: Swift.KeyPath<RowValue, Swift.UInt16>, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel content
     */
    constructor<RowValue, Sort = Foundation.SortDescriptor<RowValue>, Content, Label = SwiftUI.Text, S>(param1: S, value: Swift.KeyPath<RowValue, Swift.UInt16>, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel content
     */
    constructor<RowValue, Sort = Foundation.SortDescriptor<RowValue>, Content, Label = SwiftUI.Text>(param1: SwiftUI.LocalizedStringKey, value: Swift.KeyPath<RowValue>, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel content
     */
    constructor<RowValue, Sort = Foundation.SortDescriptor<RowValue>, Content, Label = SwiftUI.Text, S>(param1: S, value: Swift.KeyPath<RowValue>, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel content
     */
    constructor<RowValue, Sort = Foundation.SortDescriptor<RowValue>, Content, Label = SwiftUI.Text>(param1: SwiftUI.LocalizedStringKey, value: Swift.KeyPath<RowValue, Swift.UInt32>, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel content
     */
    constructor<RowValue, Sort = Foundation.SortDescriptor<RowValue>, Content, Label = SwiftUI.Text, S>(param1: S, value: Swift.KeyPath<RowValue, Swift.UInt32>, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel content
     */
    constructor<RowValue, Sort = Foundation.SortDescriptor<RowValue>, Content, Label = SwiftUI.Text>(param1: SwiftUI.LocalizedStringKey, value: Swift.KeyPath<RowValue>, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel content
     */
    constructor<RowValue, Sort = Foundation.SortDescriptor<RowValue>, Content, Label = SwiftUI.Text, S>(param1: S, value: Swift.KeyPath<RowValue>, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel content
     */
    constructor<RowValue, Sort = Foundation.SortDescriptor<RowValue>, Content, Label = SwiftUI.Text>(param1: SwiftUI.LocalizedStringKey, value: Swift.KeyPath<RowValue, Swift.UInt64>, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel content
     */
    constructor<RowValue, Sort = Foundation.SortDescriptor<RowValue>, Content, Label = SwiftUI.Text, S>(param1: S, value: Swift.KeyPath<RowValue, Swift.UInt64>, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel content
     */
    constructor<RowValue, Sort = Foundation.SortDescriptor<RowValue>, Content, Label = SwiftUI.Text>(param1: SwiftUI.LocalizedStringKey, value: Swift.KeyPath<RowValue>, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel content
     */
    constructor<RowValue, Sort = Foundation.SortDescriptor<RowValue>, Content, Label = SwiftUI.Text, S>(param1: S, value: Swift.KeyPath<RowValue>, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel content
     */
    constructor<RowValue, Sort = Foundation.SortDescriptor<RowValue>, Content, Label = SwiftUI.Text>(param1: SwiftUI.LocalizedStringKey, value: Swift.KeyPath<RowValue, Swift.UInt>, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel content
     */
    constructor<RowValue, Sort = Foundation.SortDescriptor<RowValue>, Content, Label = SwiftUI.Text, S>(param1: S, value: Swift.KeyPath<RowValue, Swift.UInt>, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel content
     */
    constructor<RowValue, Sort = Foundation.SortDescriptor<RowValue>, Content, Label = SwiftUI.Text>(param1: SwiftUI.LocalizedStringKey, value: Swift.KeyPath<RowValue>, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel content
     */
    constructor<RowValue, Sort = Foundation.SortDescriptor<RowValue>, Content, Label = SwiftUI.Text, S>(param1: S, value: Swift.KeyPath<RowValue>, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel content
     */
    constructor<RowValue, Sort = Foundation.SortDescriptor<RowValue>, Content, Label = SwiftUI.Text>(param1: SwiftUI.LocalizedStringKey, value: Swift.KeyPath<RowValue, Foundation.Date>, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel content
     */
    constructor<RowValue, Sort = Foundation.SortDescriptor<RowValue>, Content, Label = SwiftUI.Text, S>(param1: S, value: Swift.KeyPath<RowValue, Foundation.Date>, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel content
     */
    constructor<RowValue, Sort = Foundation.SortDescriptor<RowValue>, Content, Label = SwiftUI.Text>(param1: SwiftUI.LocalizedStringKey, value: Swift.KeyPath<RowValue>, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel content
     */
    constructor<RowValue, Sort = Foundation.SortDescriptor<RowValue>, Content, Label = SwiftUI.Text, S>(param1: S, value: Swift.KeyPath<RowValue>, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel content
     */
    constructor<RowValue, Sort = Foundation.SortDescriptor<RowValue>, Content, Label = SwiftUI.Text>(param1: SwiftUI.LocalizedStringKey, value: Swift.KeyPath<RowValue, Foundation.UUID>, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel content
     */
    constructor<RowValue, Sort = Foundation.SortDescriptor<RowValue>, Content, Label = SwiftUI.Text, S>(param1: S, value: Swift.KeyPath<RowValue, Foundation.UUID>, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel content
     */
    constructor<RowValue, Sort = Foundation.SortDescriptor<RowValue>, Content, Label = SwiftUI.Text>(param1: SwiftUI.LocalizedStringKey, value: Swift.KeyPath<RowValue>, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel content
     */
    constructor<RowValue, Sort = Foundation.SortDescriptor<RowValue>, Content, Label = SwiftUI.Text, S>(param1: S, value: Swift.KeyPath<RowValue>, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel comparator
     * @paramLabel content
     */
    constructor<RowValue, Sort = Foundation.SortDescriptor<RowValue>, Content, Label = SwiftUI.Text>(param1: SwiftUI.LocalizedStringKey, value: Swift.KeyPath<RowValue, Swift.String>, comparator: Swift.String.StandardComparator, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel comparator
     * @paramLabel content
     */
    constructor<RowValue, Sort = Foundation.SortDescriptor<RowValue>, Content, Label = SwiftUI.Text, S>(param1: S, value: Swift.KeyPath<RowValue, Swift.String>, comparator: Swift.String.StandardComparator, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel comparator
     * @paramLabel content
     */
    constructor<RowValue, Sort = Foundation.SortDescriptor<RowValue>, Content, Label = SwiftUI.Text>(param1: SwiftUI.LocalizedStringKey, value: Swift.KeyPath<RowValue>, comparator: Swift.String.StandardComparator, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel comparator
     * @paramLabel content
     */
    constructor<RowValue, Sort = Foundation.SortDescriptor<RowValue>, Content, Label = SwiftUI.Text, S>(param1: S, value: Swift.KeyPath<RowValue>, comparator: Swift.String.StandardComparator, content: (param0: (RowValue))=> Content);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel comparator
     */
    constructor<RowValue, Sort = Foundation.SortDescriptor<RowValue>, Content = SwiftUI.Text, Label = SwiftUI.Text>(param1: SwiftUI.LocalizedStringKey, value: Swift.KeyPath<RowValue, Swift.String>, comparator: Swift.String.StandardComparator);
    /**
     * @paramLabel _
     * @paramLabel value
     * @paramLabel comparator
     */
    constructor<RowValue, Sort = Foundation.SortDescriptor<RowValue>, Content = SwiftUI.Text, Label = SwiftUI.Text, S>(param1: S, value: Swift.KeyPath<RowValue, Swift.String>, comparator: Swift.String.StandardComparator);
}