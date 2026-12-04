export * from "./Binding"

import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

export class FocusState<Value>{
    wrappedValue: Value
    projectedValue: SwiftUI.FocusState
    constructor<Value = Swift.Bool>();
    constructor<Value = T?, T>();
}