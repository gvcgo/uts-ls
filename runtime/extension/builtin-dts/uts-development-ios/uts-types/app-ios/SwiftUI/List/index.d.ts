import * as Data from 'Data';
import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

export class List<SelectionValue, Content>{
    /**
     * @paramLabel selection
     * @paramLabel content
     */
    constructor<SelectionValue, Content>(selection: SwiftUI.Binding<Swift.Set>, content: (param0: void)=> Content);
    /**
     * @paramLabel selection
     * @paramLabel content
     */
    constructor<SelectionValue, Content>(selection: SwiftUI.Binding, content: (param0: void)=> Content);
    body: some
    /**
     * @paramLabel _
     * @paramLabel selection
     * @paramLabel rowContent
     */
    constructor<SelectionValue, Content = SwiftUI.ForEach<Data, Data, RowContent, Data.Element>(param1: Data, selection: SwiftUI.Binding<Swift.Set>, rowContent: (param0: (Data.Element))=> RowContent);
    /**
     * @paramLabel _
     * @paramLabel children
     * @paramLabel selection
     * @paramLabel rowContent
     */
    constructor<SelectionValue, Content = SwiftUI.OutlineGroup<Data, Data, RowContent, Data.Element>(param1: Data, children: Swift.KeyPath<Data.Element>, selection: SwiftUI.Binding<Swift.Set>, rowContent: (param0: (Data.Element))=> RowContent);
    /**
     * @paramLabel _
     * @paramLabel id
     * @paramLabel selection
     * @paramLabel rowContent
     */
    constructor<SelectionValue, Content = SwiftUI.ForEach<Data, Data, ID, RowContent>(param1: Data, id: Swift.KeyPath<Data.Element, ID>, selection: SwiftUI.Binding<Swift.Set>, rowContent: (param0: (Data.Element))=> RowContent);
    /**
     * @paramLabel _
     * @paramLabel id
     * @paramLabel children
     * @paramLabel selection
     * @paramLabel rowContent
     */
    constructor<SelectionValue, Content = SwiftUI.OutlineGroup<Data, Data, ID, RowContent>(param1: Data, id: Swift.KeyPath<Data.Element, ID>, children: Swift.KeyPath<Data.Element>, selection: SwiftUI.Binding<Swift.Set>, rowContent: (param0: (Data.Element))=> RowContent);
    /**
     * @paramLabel _
     * @paramLabel selection
     * @paramLabel rowContent
     */
    constructor<SelectionValue, Content = SwiftUI.ForEach<Swift.Range<Swift.Int>, RowContent>(param1: Swift.Range<Swift.Int>, selection: SwiftUI.Binding<Swift.Set>, rowContent: (param0: (Swift.Int))=> RowContent);
    /**
     * @paramLabel _
     * @paramLabel selection
     * @paramLabel rowContent
     */
    constructor<SelectionValue, Content = SwiftUI.ForEach<Data, Data, RowContent, Data.Element>(param1: Data, selection: SwiftUI.Binding, rowContent: (param0: (Data.Element))=> RowContent);
    /**
     * @paramLabel _
     * @paramLabel children
     * @paramLabel selection
     * @paramLabel rowContent
     */
    constructor<SelectionValue, Content = SwiftUI.OutlineGroup<Data, Data, RowContent, Data.Element>(param1: Data, children: Swift.KeyPath<Data.Element>, selection: SwiftUI.Binding, rowContent: (param0: (Data.Element))=> RowContent);
    /**
     * @paramLabel _
     * @paramLabel id
     * @paramLabel selection
     * @paramLabel rowContent
     */
    constructor<SelectionValue, Content = SwiftUI.ForEach<Data, Data, ID, RowContent>(param1: Data, id: Swift.KeyPath<Data.Element, ID>, selection: SwiftUI.Binding, rowContent: (param0: (Data.Element))=> RowContent);
    /**
     * @paramLabel _
     * @paramLabel id
     * @paramLabel children
     * @paramLabel selection
     * @paramLabel rowContent
     */
    constructor<SelectionValue, Content = SwiftUI.OutlineGroup<Data, Data, ID, RowContent>(param1: Data, id: Swift.KeyPath<Data.Element, ID>, children: Swift.KeyPath<Data.Element>, selection: SwiftUI.Binding, rowContent: (param0: (Data.Element))=> RowContent);
    /**
     * @paramLabel _
     * @paramLabel selection
     * @paramLabel rowContent
     */
    constructor<SelectionValue, Content = SwiftUI.ForEach<Swift.Range<Swift.Int>, RowContent>(param1: Swift.Range<Swift.Int>, selection: SwiftUI.Binding, rowContent: (param0: (Swift.Int))=> RowContent);
    /**
     * @paramLabel content
     */
    constructor<SelectionValue = Swift.Never, Content>(content: (param0: void)=> Content);
    /**
     * @paramLabel _
     * @paramLabel rowContent
     */
    constructor<SelectionValue = Swift.Never, Content = SwiftUI.ForEach<Data, Data, RowContent, Data.Element>(param1: Data, rowContent: (param0: (Data.Element))=> RowContent);
    /**
     * @paramLabel _
     * @paramLabel children
     * @paramLabel rowContent
     */
    constructor<SelectionValue = Swift.Never, Content = SwiftUI.OutlineGroup<Data, Data, RowContent, Data.Element>(param1: Data, children: Swift.KeyPath<Data.Element>, rowContent: (param0: (Data.Element))=> RowContent);
    /**
     * @paramLabel _
     * @paramLabel id
     * @paramLabel rowContent
     */
    constructor<SelectionValue = Swift.Never, Content = SwiftUI.ForEach<Data, Data, ID, RowContent>(param1: Data, id: Swift.KeyPath<Data.Element, ID>, rowContent: (param0: (Data.Element))=> RowContent);
    /**
     * @paramLabel _
     * @paramLabel id
     * @paramLabel children
     * @paramLabel rowContent
     */
    constructor<SelectionValue = Swift.Never, Content = SwiftUI.OutlineGroup<Data, Data, ID, RowContent>(param1: Data, id: Swift.KeyPath<Data.Element, ID>, children: Swift.KeyPath<Data.Element>, rowContent: (param0: (Data.Element))=> RowContent);
    /**
     * @paramLabel _
     * @paramLabel rowContent
     */
    constructor<SelectionValue = Swift.Never, Content = SwiftUI.ForEach<Swift.Range<Swift.Int>, RowContent>(param1: Swift.Range<Swift.Int>, rowContent: (param0: (Swift.Int))=> RowContent);
    /**
     * @paramLabel _
     * @paramLabel selection
     * @paramLabel rowContent
     */
    constructor<SelectionValue, Content = SwiftUI.ForEach<Swift.LazyMapSequence<Data.Indices, Data, RowContent, Data.Element, Data.Index>(param1: SwiftUI.Binding<Data>, selection: SwiftUI.Binding<Swift.Set>, rowContent: (param0: (SwiftUI.Binding<Data.Element>))=> RowContent);
    /**
     * @paramLabel _
     * @paramLabel id
     * @paramLabel selection
     * @paramLabel rowContent
     */
    constructor<SelectionValue, Content = SwiftUI.ForEach<Swift.LazyMapSequence<Data.Indices, Data, ID, RowContent, Data.Index>(param1: SwiftUI.Binding<Data>, id: Swift.KeyPath<Data.Element, ID>, selection: SwiftUI.Binding<Swift.Set>, rowContent: (param0: (SwiftUI.Binding<Data.Element>))=> RowContent);
    /**
     * @paramLabel _
     * @paramLabel selection
     * @paramLabel rowContent
     */
    constructor<SelectionValue, Content = SwiftUI.ForEach<Swift.LazyMapSequence<Data.Indices, Data, RowContent, Data.Element, Data.Index>(param1: SwiftUI.Binding<Data>, selection: SwiftUI.Binding, rowContent: (param0: (SwiftUI.Binding<Data.Element>))=> RowContent);
    /**
     * @paramLabel _
     * @paramLabel id
     * @paramLabel selection
     * @paramLabel rowContent
     */
    constructor<SelectionValue, Content = SwiftUI.ForEach<Swift.LazyMapSequence<Data.Indices, Data, ID, RowContent, Data.Index>(param1: SwiftUI.Binding<Data>, id: Swift.KeyPath<Data.Element, ID>, selection: SwiftUI.Binding, rowContent: (param0: (SwiftUI.Binding<Data.Element>))=> RowContent);
    /**
     * @paramLabel _
     * @paramLabel rowContent
     */
    constructor<SelectionValue = Swift.Never, Content = SwiftUI.ForEach<Swift.LazyMapSequence<Data.Indices, Data, RowContent, Data.Element, Data.Index>(param1: SwiftUI.Binding<Data>, rowContent: (param0: (SwiftUI.Binding<Data.Element>))=> RowContent);
    /**
     * @paramLabel _
     * @paramLabel id
     * @paramLabel rowContent
     */
    constructor<SelectionValue = Swift.Never, Content = SwiftUI.ForEach<Swift.LazyMapSequence<Data.Indices, Data, ID, RowContent, Data.Index>(param1: SwiftUI.Binding<Data>, id: Swift.KeyPath<Data.Element, ID>, rowContent: (param0: (SwiftUI.Binding<Data.Element>))=> RowContent);
    /**
     * @paramLabel _
     * @paramLabel children
     * @paramLabel selection
     * @paramLabel rowContent
     */
    constructor<SelectionValue, Content = SwiftUI.OutlineGroup<SwiftUI.Binding<Data>, Data, RowContent, Data.Element>(param1: SwiftUI.Binding<Data>, children: Swift.WritableKeyPath<Data.Element>, selection: SwiftUI.Binding<Swift.Set>, rowContent: (param0: (SwiftUI.Binding<Data.Element>))=> RowContent);
    /**
     * @paramLabel _
     * @paramLabel id
     * @paramLabel children
     * @paramLabel selection
     * @paramLabel rowContent
     */
    constructor<SelectionValue, Content = SwiftUI.OutlineGroup<SwiftUI.Binding<Data>, Data, ID, RowContent>(param1: SwiftUI.Binding<Data>, id: Swift.KeyPath<Data.Element, ID>, children: Swift.WritableKeyPath<Data.Element>, selection: SwiftUI.Binding<Swift.Set>, rowContent: (param0: (SwiftUI.Binding<Data.Element>))=> RowContent);
    /**
     * @paramLabel _
     * @paramLabel children
     * @paramLabel selection
     * @paramLabel rowContent
     */
    constructor<SelectionValue, Content = SwiftUI.OutlineGroup<SwiftUI.Binding<Data>, Data, RowContent, Data.Element>(param1: SwiftUI.Binding<Data>, children: Swift.WritableKeyPath<Data.Element>, selection: SwiftUI.Binding, rowContent: (param0: (SwiftUI.Binding<Data.Element>))=> RowContent);
    /**
     * @paramLabel _
     * @paramLabel id
     * @paramLabel children
     * @paramLabel selection
     * @paramLabel rowContent
     */
    constructor<SelectionValue, Content = SwiftUI.OutlineGroup<SwiftUI.Binding<Data>, Data, ID, RowContent>(param1: SwiftUI.Binding<Data>, id: Swift.KeyPath<Data.Element, ID>, children: Swift.WritableKeyPath<Data.Element>, selection: SwiftUI.Binding, rowContent: (param0: (SwiftUI.Binding<Data.Element>))=> RowContent);
    /**
     * @paramLabel _
     * @paramLabel children
     * @paramLabel rowContent
     */
    constructor<SelectionValue = Swift.Never, Content = SwiftUI.OutlineGroup<SwiftUI.Binding<Data>, Data, RowContent, Data.Element>(param1: SwiftUI.Binding<Data>, children: Swift.WritableKeyPath<Data.Element>, rowContent: (param0: (SwiftUI.Binding<Data.Element>))=> RowContent);
    /**
     * @paramLabel _
     * @paramLabel id
     * @paramLabel children
     * @paramLabel rowContent
     */
    constructor<SelectionValue = Swift.Never, Content = SwiftUI.OutlineGroup<SwiftUI.Binding<Data>, Data, ID, RowContent>(param1: SwiftUI.Binding<Data>, id: Swift.KeyPath<Data.Element, ID>, children: Swift.WritableKeyPath<Data.Element>, rowContent: (param0: (SwiftUI.Binding<Data.Element>))=> RowContent);
    /**
     * @paramLabel _
     * @paramLabel editActions
     * @paramLabel selection
     * @paramLabel rowContent
     */
    constructor<SelectionValue, Content = SwiftUI.ForEach<SwiftUI.IndexedIdentifierCollection<Data, Data, RowContent, Data.Element, Data.Index>(param1: SwiftUI.Binding<Data>, editActions: SwiftUI.EditActions<Data>, selection: SwiftUI.Binding<Swift.Set>, rowContent: (param0: (SwiftUI.Binding<Data.Element>))=> RowContent);
    /**
     * @paramLabel _
     * @paramLabel id
     * @paramLabel editActions
     * @paramLabel selection
     * @paramLabel rowContent
     */
    constructor<SelectionValue, Content = SwiftUI.ForEach<SwiftUI.IndexedIdentifierCollection<Data, Data, ID, RowContent, Data.Index>(param1: SwiftUI.Binding<Data>, id: Swift.KeyPath<Data.Element, ID>, editActions: SwiftUI.EditActions<Data>, selection: SwiftUI.Binding<Swift.Set>, rowContent: (param0: (SwiftUI.Binding<Data.Element>))=> RowContent);
    /**
     * @paramLabel _
     * @paramLabel editActions
     * @paramLabel selection
     * @paramLabel rowContent
     */
    constructor<SelectionValue, Content = SwiftUI.ForEach<SwiftUI.IndexedIdentifierCollection<Data, Data, RowContent, Data.Element, Data.Index>(param1: SwiftUI.Binding<Data>, editActions: SwiftUI.EditActions<Data>, selection: SwiftUI.Binding, rowContent: (param0: (SwiftUI.Binding<Data.Element>))=> RowContent);
    /**
     * @paramLabel _
     * @paramLabel id
     * @paramLabel editActions
     * @paramLabel selection
     * @paramLabel rowContent
     */
    constructor<SelectionValue, Content = SwiftUI.ForEach<SwiftUI.IndexedIdentifierCollection<Data, Data, ID, RowContent, Data.Index>(param1: SwiftUI.Binding<Data>, id: Swift.KeyPath<Data.Element, ID>, editActions: SwiftUI.EditActions<Data>, selection: SwiftUI.Binding, rowContent: (param0: (SwiftUI.Binding<Data.Element>))=> RowContent);
    /**
     * @paramLabel _
     * @paramLabel editActions
     * @paramLabel rowContent
     */
    constructor<SelectionValue = Swift.Never, Content = SwiftUI.ForEach<SwiftUI.IndexedIdentifierCollection<Data, Data, RowContent, Data.Element, Data.Index>(param1: SwiftUI.Binding<Data>, editActions: SwiftUI.EditActions<Data>, rowContent: (param0: (SwiftUI.Binding<Data.Element>))=> RowContent);
    /**
     * @paramLabel _
     * @paramLabel id
     * @paramLabel editActions
     * @paramLabel rowContent
     */
    constructor<SelectionValue = Swift.Never, Content = SwiftUI.ForEach<SwiftUI.IndexedIdentifierCollection<Data, Data, ID, RowContent, Data.Index>(param1: SwiftUI.Binding<Data>, id: Swift.KeyPath<Data.Element, ID>, editActions: SwiftUI.EditActions<Data>, rowContent: (param0: (SwiftUI.Binding<Data.Element>))=> RowContent);
}