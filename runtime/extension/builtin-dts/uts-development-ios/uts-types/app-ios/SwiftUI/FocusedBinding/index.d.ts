import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

export class FocusedBinding<Value>{
    /**
     * @paramLabel _
     */
    constructor<Value>(param1: Swift.KeyPath<SwiftUI.FocusedValues>);
    wrappedValue: Value
    projectedValue: SwiftUI.Binding
}