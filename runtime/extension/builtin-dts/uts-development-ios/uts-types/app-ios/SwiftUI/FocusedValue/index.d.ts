import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

export class FocusedValue<Value>{
    /**
     * @paramLabel _
     */
    constructor<Value>(param1: Swift.KeyPath<SwiftUI.FocusedValues>);
    wrappedValue: Value
}