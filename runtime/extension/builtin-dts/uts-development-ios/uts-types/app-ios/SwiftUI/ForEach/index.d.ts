import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';
import * as Data from 'Data';

/**
 * A structure that computes views on demand from an underlying collection of
 
identified data.
 */
export class ForEach<Data, ID, Content>{
    /**
     * The collection of underlying identified data that SwiftUI uses to create
 
views dynamically.
     */
    data: Data
    /**
     * A function to create content on demand using the underlying data.
     */
    content: (param0: (Data.Element))=> Content
    /**
     * Creates an instance that uniquely identifies and creates views across
 
updates based on the identity of the underlying data.
     * @paramLabel _
     * @paramLabel content
     */
    constructor<Data, ID = Data.Element.ID, Content, V = Content.TableRowValue, Data.Element>(param1: Data, content: (param0: (Data.Element))=> Content);
    /**
     * Creates an instance that uniquely identifies and creates views across
 
updates based on the identity of the underlying data.
     * @paramLabel _
     * @paramLabel id
     * @paramLabel content
     */
    constructor<Data, ID, Content, V = Content.TableRowValue>(param1: Data, id: Swift.KeyPath<Data.Element, ID>, content: (param0: (Data.Element))=> Content);
    /**
     * Creates an instance that uniquely identifies and creates views across
 
updates based on the identity of the underlying data.
     * @paramLabel _
     * @paramLabel content
     */
    constructor<Data = Swift.Range<Swift.Int>, ID = Swift.Int, Content, V = Content.TableRowValue>(param1: Swift.Range<Swift.Int>, content: (param0: (Swift.Int))=> Content);
    /**
     * The content and behavior of the chart content.
     */
    body: Swift.Never
    /**
     * Creates an instance that uniquely identifies and creates views across
 
updates based on the identity of the underlying data.
     * @paramLabel _
     * @paramLabel content
     */
    constructor<Data, ID = Data.Element.ID, Content, Data.Element>(param1: Data, content: (param0: (Data.Element))=> Content);
    /**
     * Creates an instance that uniquely identifies and creates views across
 
updates based on the identity of the underlying data.
     * @paramLabel _
     * @paramLabel id
     * @paramLabel content
     */
    constructor<Data, ID, Content>(param1: Data, id: Swift.KeyPath<Data.Element, ID>, content: (param0: (Data.Element))=> Content);
    /**
     * Creates an instance that uniquely identifies and creates views across
 
updates based on the identity of the underlying data.
     * @paramLabel _
     * @paramLabel editActions
     * @paramLabel content
     */
    constructor<Data = SwiftUI.IndexedIdentifierCollection<C, ID = C.Element.ID, Content = SwiftUI.EditableCollectionContent<R, C, R, C.Element, C.Index>(param1: SwiftUI.Binding<C>, editActions: SwiftUI.EditActions<C>, content: (param0: (SwiftUI.Binding<C.Element>))=> R);
    /**
     * Creates an instance that uniquely identifies and creates views across
 
updates based on the identity of the underlying data.
     * @paramLabel _
     * @paramLabel id
     * @paramLabel editActions
     * @paramLabel content
     */
    constructor<Data = SwiftUI.IndexedIdentifierCollection<C, ID, Content = SwiftUI.EditableCollectionContent<R, C, R, C.Index>(param1: SwiftUI.Binding<C>, id: Swift.KeyPath<C.Element, ID>, editActions: SwiftUI.EditActions<C>, content: (param0: (SwiftUI.Binding<C.Element>))=> R);
    /**
     * Creates an instance that uniquely identifies and creates views across
 
updates based on the identity of the underlying data.
     * @paramLabel _
     * @paramLabel content
     */
    constructor<Data, ID = Data.Element.ID, Content, Data.Element>(param1: Data, content: (param0: (Data.Element))=> Content);
    /**
     * Creates an instance that uniquely identifies and creates views across
 
updates based on the identity of the underlying data.
     * @paramLabel _
     * @paramLabel id
     * @paramLabel content
     */
    constructor<Data, ID, Content>(param1: Data, id: Swift.KeyPath<Data.Element, ID>, content: (param0: (Data.Element))=> Content);
    /**
     * Creates an instance that uniquely identifies and creates views across
 
updates based on the identity of the underlying data.
     * @paramLabel _
     * @paramLabel content
     */
    constructor<Data = Swift.LazyMapSequence<C.Indices, ID = C.Element.ID, Content, C, C.Element, C.Index>(param1: SwiftUI.Binding<C>, content: (param0: (SwiftUI.Binding<C.Element>))=> Content);
    /**
     * Creates an instance that uniquely identifies and creates views across
 
updates based on the identity of the underlying data.
     * @paramLabel _
     * @paramLabel id
     * @paramLabel content
     */
    constructor<Data = Swift.LazyMapSequence<C.Indices, ID, Content, C, C.Index>(param1: SwiftUI.Binding<C>, id: Swift.KeyPath<C.Element, ID>, content: (param0: (SwiftUI.Binding<C.Element>))=> Content);
    /**
     * Creates an instance that uniquely identifies and creates views across
 
updates based on the identity of the underlying data.
     * @paramLabel _
     * @paramLabel content
     */
    constructor<Data = Swift.Range<Swift.Int>, ID = Swift.Int, Content>(param1: Swift.Range<Swift.Int>, content: (param0: (Swift.Int))=> Content);
}