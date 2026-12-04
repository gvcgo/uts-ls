import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

/**
 * A property wrapper that reads a value from a view’s environment.
 */
export class Environment<Value>{
    /**
     * Creates an environment property to read the specified key path.
     * @paramLabel _
     */
    constructor<Value>(param1: Swift.KeyPath<SwiftUI.EnvironmentValues, Value>);
    /**
     * The current value of the environment property.
     */
    wrappedValue: Value
}