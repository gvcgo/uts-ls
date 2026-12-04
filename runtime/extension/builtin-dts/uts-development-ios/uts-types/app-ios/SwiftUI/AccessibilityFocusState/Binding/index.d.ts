import * as SwiftUI from 'SwiftUI';

export namespace AccessibilityFocusState{
    export class Binding<Value>{
        /**
         * The underlying value referenced by the bound property.
         */
        wrappedValue: Value
        /**
         * The currently focused element.
         */
        projectedValue: SwiftUI.AccessibilityFocusState
    }
}