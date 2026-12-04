export * from "./Binding"

import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

/**
 * A property wrapper type that can read and write a value that SwiftUI updates
 
as the focus of any active accessibility technology, such as VoiceOver,
 
changes.
 */
export class AccessibilityFocusState<Value>{
    /**
     * The current state value, taking into account whatever bindings might be
 
in effect due to the current location of focus.
     */
    wrappedValue: Value
    /**
     * A projection of the state value that can be used to establish bindings between view content
 
and accessibility focus placement.
     */
    projectedValue: SwiftUI.AccessibilityFocusState
    /**
     * Creates a new accessibility focus state for a Boolean value, using the accessibility
 
technologies you specify.
     */
    constructor<Value = Swift.Bool>();
    /**
     * Creates a new accessibility focus state for a Boolean value, using the accessibility
 
technologies you specify.
     * @paramLabel for
     */
    constructor<Value = Swift.Bool>(_for: SwiftUI.AccessibilityTechnologies);
    /**
     * Creates a new accessibility focus state for a Boolean value, using the accessibility
 
technologies you specify.
     */
    constructor<Value = T?, T>();
    /**
     * Creates a new accessibility focus state for a Boolean value, using the accessibility
 
technologies you specify.
     * @paramLabel for
     */
    constructor<Value = T?, T>(_for: SwiftUI.AccessibilityTechnologies);
}