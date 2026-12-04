import * as SwiftUI from 'SwiftUI';
import * as Swift from 'Swift';

export interface TextSelectability{
    /**
     * A Boolean value that indicates whether the selectability type allows
 
selection.
     */
    /**
     * A selectability value that enables text selection by a person using your app.
     */
    /**
     * A selectability value that disables text selection by the person using your app.
     */
}

export namespace TextSelectability{
    export var allowsSelection: Swift.Bool
    export var enabled: SwiftUI.EnabledTextSelectability
    export var disabled: SwiftUI.DisabledTextSelectability
}