import * as SwiftUI from 'SwiftUI';

export namespace FocusState{
    export class Binding<Value>{
        wrappedValue: Value
        projectedValue: SwiftUI.FocusState
    }
}