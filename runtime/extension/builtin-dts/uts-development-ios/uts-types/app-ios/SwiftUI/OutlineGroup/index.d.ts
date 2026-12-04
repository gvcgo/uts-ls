import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

/**
 * A structure that computes views and disclosure groups on demand from an
 
underlying collection of tree-structured, identified data.
 */
export class OutlineGroup<Data, ID, Parent, Leaf, Subgroup>{
    /**
     * Creates an outline group from a binding to a collection of root data
 
elements, the key path to a data element’s identifier, and a key path to
 
its children.
     * @paramLabel _
     * @paramLabel children
     * @paramLabel content
     */
    constructor<Data, ID = DataElement.ID, Parent = Leaf, Leaf, Subgroup = SwiftUI.DisclosureGroup<Parent, DataElement = Data.Element>(param1: DataElement, children: Swift.KeyPath<DataElement>, content: (param0: (DataElement))=> Leaf);
    /**
     * Creates an outline group from a binding to a collection of root data
 
elements, the key path to a data element’s identifier, and a key path to
 
its children.
     * @paramLabel _
     * @paramLabel children
     * @paramLabel content
     */
    constructor<Data, ID = DataElement.ID, Parent = Leaf, Leaf, Subgroup = SwiftUI.DisclosureGroup<Parent, DataElement = Data.Element>(param1: Data, children: Swift.KeyPath<DataElement>, content: (param0: (DataElement))=> Leaf);
    /**
     * Creates an outline group from a binding to a collection of root data
 
elements, the key path to a data element’s identifier, and a key path to
 
its children.
     * @paramLabel _
     * @paramLabel id
     * @paramLabel children
     * @paramLabel content
     */
    constructor<Data, ID, Parent = Leaf, Leaf, Subgroup = SwiftUI.DisclosureGroup<Parent, DataElement = Data.Element>(param1: DataElement, id: Swift.KeyPath<DataElement, ID>, children: Swift.KeyPath<DataElement>, content: (param0: (DataElement))=> Leaf);
    /**
     * Creates an outline group from a binding to a collection of root data
 
elements, the key path to a data element’s identifier, and a key path to
 
its children.
     * @paramLabel _
     * @paramLabel id
     * @paramLabel children
     * @paramLabel content
     */
    constructor<Data, ID, Parent = Leaf, Leaf, Subgroup = SwiftUI.DisclosureGroup<Parent, DataElement = Data.Element>(param1: Data, id: Swift.KeyPath<DataElement, ID>, children: Swift.KeyPath<DataElement>, content: (param0: (DataElement))=> Leaf);
    /**
     * The content and behavior of the view.
     */
    body: some
    /**
     * Creates an outline group from a binding to a collection of root data
 
elements, the key path to a data element’s identifier, and a key path to
 
its children.
     * @paramLabel _
     * @paramLabel children
     * @paramLabel content
     */
    constructor<Data = SwiftUI.Binding<C>, ID = E.ID, Parent = Leaf, Leaf, Subgroup = SwiftUI.DisclosureGroup<Parent, C, E = C.Element>(param1: SwiftUI.Binding<E>, children: Swift.WritableKeyPath<E>, content: (param0: (SwiftUI.Binding<E>))=> Leaf);
    /**
     * Creates an outline group from a binding to a collection of root data
 
elements, the key path to a data element’s identifier, and a key path to
 
its children.
     * @paramLabel _
     * @paramLabel children
     * @paramLabel content
     */
    constructor<Data = SwiftUI.Binding<C>, ID = E.ID, Parent = Leaf, Leaf, Subgroup = SwiftUI.DisclosureGroup<Parent, C, E = C.Element>(param1: SwiftUI.Binding<C>, children: Swift.WritableKeyPath<E>, content: (param0: (SwiftUI.Binding<E>))=> Leaf);
    /**
     * Creates an outline group from a binding to a collection of root data
 
elements, the key path to a data element’s identifier, and a key path to
 
its children.
     * @paramLabel _
     * @paramLabel id
     * @paramLabel children
     * @paramLabel content
     */
    constructor<Data = SwiftUI.Binding<C>, ID, Parent = Leaf, Leaf, Subgroup = SwiftUI.DisclosureGroup<Parent, C, E = C.Element>(param1: SwiftUI.Binding<E>, id: Swift.KeyPath<E, ID>, children: Swift.WritableKeyPath<E>, content: (param0: (SwiftUI.Binding<E>))=> Leaf);
    /**
     * Creates an outline group from a binding to a collection of root data
 
elements, the key path to a data element’s identifier, and a key path to
 
its children.
     * @paramLabel _
     * @paramLabel id
     * @paramLabel children
     * @paramLabel content
     */
    constructor<Data = SwiftUI.Binding<C>, ID, Parent = Leaf, Leaf, Subgroup = SwiftUI.DisclosureGroup<Parent, C, E = C.Element>(param1: SwiftUI.Binding<C>, id: Swift.KeyPath<E, ID>, children: Swift.WritableKeyPath<E>, content: (param0: (SwiftUI.Binding<E>))=> Leaf);
}