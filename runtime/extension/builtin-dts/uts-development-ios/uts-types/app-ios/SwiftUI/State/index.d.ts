import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

/**
 * A property wrapper type that can read and write a value managed by SwiftUI.
 */
export class State<Value>{
    /**
     * Creates the state with an initial value.
     * @paramLabel wrappedValue
     */
    constructor<Value>(wrappedValue: Value);
    /**
     * Creates the state with an initial value.
     * @paramLabel initialValue
     */
    constructor<Value>(initialValue: Value);
    /**
     * The underlying value referenced by the state variable.
     */
    wrappedValue: Value
    /**
     * A binding to the state value.
     */
    projectedValue: SwiftUI.Binding<Value>
    /**
     * Creates the state with an initial value.
     */
    constructor<Value>();
}