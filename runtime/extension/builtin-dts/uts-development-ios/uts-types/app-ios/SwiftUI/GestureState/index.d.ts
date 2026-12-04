import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

export class GestureState<Value>{
    /**
     * @paramLabel wrappedValue
     */
    constructor<Value>(wrappedValue: Value);
    /**
     * @paramLabel initialValue
     */
    constructor<Value>(initialValue: Value);
    /**
     * @paramLabel wrappedValue
     * @paramLabel resetTransaction
     */
    constructor<Value>(wrappedValue: Value, resetTransaction: SwiftUI.Transaction);
    /**
     * @paramLabel initialValue
     * @paramLabel resetTransaction
     */
    constructor<Value>(initialValue: Value, resetTransaction: SwiftUI.Transaction);
    /**
     * @paramLabel wrappedValue
     * @paramLabel reset
     */
    constructor<Value>(wrappedValue: Value, reset: (param0: [Value, SwiftUI.Transaction])=> void);
    /**
     * @paramLabel initialValue
     * @paramLabel reset
     */
    constructor<Value>(initialValue: Value, reset: (param0: [Value, SwiftUI.Transaction])=> void);
    wrappedValue: Value
    projectedValue: SwiftUI.GestureState<Value>
    /**
     * @paramLabel resetTransaction
     */
    constructor<Value>(resetTransaction: SwiftUI.Transaction);
    /**
     * @paramLabel reset
     */
    constructor<Value>(reset: (param0: [Value, SwiftUI.Transaction])=> void);
}