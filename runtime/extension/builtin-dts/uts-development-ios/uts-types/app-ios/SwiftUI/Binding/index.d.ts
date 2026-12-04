import * as Value from 'Value';
import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

/**
 * A property wrapper type that can read and write a value owned by a source of
 
truth.
 */
export class Binding<Value>{
    /**
     * The binding’s transaction.
     */
    transaction: SwiftUI.Transaction
    /**
     * Creates a binding with closures that read and write the binding value.
     * @paramLabel get
     * @paramLabel set
     */
    constructor<Value>(get: (param0: void)=> Value, set: (param0: (Value))=> void);
    /**
     * Creates a binding with closures that read and write the binding value.
     * @paramLabel get
     * @paramLabel set
     */
    constructor<Value>(get: (param0: void)=> Value, set: (param0: [Value, SwiftUI.Transaction])=> void);
    /**
     * Creates a binding with an immutable value.
     * @paramLabel _
     */
    static constant<Value>(param1: Value): SwiftUI.Binding<Value>;
    /**
     * The underlying value referenced by the binding variable.
     */
    wrappedValue: Value
    /**
     * A projection of the binding value that returns a binding.
     */
    projectedValue: SwiftUI.Binding<Value>
    /**
     * Creates a binding with closures that read and write the binding value.
     * @paramLabel projectedValue
     */
    constructor<Value>(projectedValue: SwiftUI.Binding<Value>);
    /**
     * Creates a binding with closures that read and write the binding value.
     * @paramLabel _
     */
    constructor<Value = V?, V>(param1: SwiftUI.Binding<V>);
    /**
     * Creates a binding with closures that read and write the binding value.
     * @paramLabel _
     */
    constructor<Value>(param1: SwiftUI.Binding);
    /**
     * Creates a binding with closures that read and write the binding value.
     * @paramLabel _
     */
    constructor<Value = Swift.AnyHashable, V>(param1: SwiftUI.Binding<V>);
    /**
     * The stable identity of the entity associated with this instance.
     */
    id: Value.ID
    /**
     * The position of the first element in a nonempty collection.
     */
    startIndex: Value.Index
    /**
     * The collection’s “past the end” position—that is, the position one
 
greater than the last valid subscript argument.
     */
    endIndex: Value.Index
    /**
     * The indices that are valid for subscripting the collection, in ascending
 
order.
     */
    indices: Value.Indices
    /**
     * Returns an index that is the specified distance from the given index,
 
unless that distance is beyond a given limiting index.
     * @paramLabel after
     */
    index<Value>(after: Value.Index): Value.Index;
    /**
     * Replaces the given index with its successor.
     * @paramLabel after
     */
    formIndex<Value>(after: Value.Index): void;
    /**
     * Returns an index that is the specified distance from the given index,
 
unless that distance is beyond a given limiting index.
     * @paramLabel before
     */
    index<Value>(before: Value.Index): Value.Index;
    /**
     * Replaces the given index with its successor.
     * @paramLabel before
     */
    formIndex<Value>(before: Value.Index): void;
    /**
     * Specifies a transaction for the binding.
     * @paramLabel _
     */
    transaction<Value>(param1: SwiftUI.Transaction): SwiftUI.Binding<Value>;
    /**
     * Specifies an animation to perform when the binding value changes.
     * @paramLabel _
     */
    animation<Value>(param1: SwiftUI.Animation): SwiftUI.Binding<Value>;
}