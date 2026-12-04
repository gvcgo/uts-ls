import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

/**
 * A struct representing an entry in an Accessibility Rotor.
 */
export class AccessibilityRotorEntry<ID>{
    /**
     * Create a Rotor entry with a specific label, identifier and namespace,
 
and with an optional range.
     * @paramLabel _
     * @paramLabel id
     * @paramLabel textRange
     * @paramLabel prepare
     */
    constructor<ID>(param1: SwiftUI.Text, id: ID, textRange: Swift.Range<Swift.String.Index>, prepare: (param0: void)=> void);
    /**
     * Create a Rotor entry with a specific label, identifier and namespace,
 
and with an optional range.
     * @paramLabel _
     * @paramLabel id
     * @paramLabel in
     * @paramLabel textRange
     * @paramLabel prepare
     */
    constructor<ID>(param1: SwiftUI.Text, id: ID, _in: SwiftUI.Namespace.ID, textRange: Swift.Range<Swift.String.Index>, prepare: (param0: void)=> void);
    /**
     * Create a Rotor entry with a specific label, identifier and namespace,
 
and with an optional range.
     * @paramLabel _
     * @paramLabel textRange
     * @paramLabel prepare
     */
    constructor<ID = Swift.Never>(param1: SwiftUI.Text, textRange: Swift.Range<Swift.String.Index>, prepare: (param0: void)=> void);
    /**
     * Create a Rotor entry with a specific label, identifier and namespace,
 
and with an optional range.
     * @paramLabel _
     * @paramLabel id
     * @paramLabel textRange
     * @paramLabel prepare
     */
    constructor<ID>(param1: SwiftUI.LocalizedStringKey, id: ID, textRange: Swift.Range<Swift.String.Index>, prepare: (param0: void)=> void);
    /**
     * Create a Rotor entry with a specific label, identifier and namespace,
 
and with an optional range.
     * @paramLabel _
     * @paramLabel id
     * @paramLabel textRange
     * @paramLabel prepare
     */
    constructor<ID, L>(param1: L, id: ID, textRange: Swift.Range<Swift.String.Index>, prepare: (param0: void)=> void);
    /**
     * Create a Rotor entry with a specific label, identifier and namespace,
 
and with an optional range.
     * @paramLabel _
     * @paramLabel id
     * @paramLabel in
     * @paramLabel textRange
     * @paramLabel prepare
     */
    constructor<ID>(param1: SwiftUI.LocalizedStringKey, id: ID, _in: SwiftUI.Namespace.ID, textRange: Swift.Range<Swift.String.Index>, prepare: (param0: void)=> void);
    /**
     * Create a Rotor entry with a specific label, identifier and namespace,
 
and with an optional range.
     * @paramLabel _
     * @paramLabel _
     * @paramLabel in
     * @paramLabel textRange
     * @paramLabel prepare
     */
    constructor<ID, L>(param1: L, param2: ID, _in: SwiftUI.Namespace.ID, textRange: Swift.Range<Swift.String.Index>, prepare: (param0: void)=> void);
    /**
     * Create a Rotor entry with a specific label, identifier and namespace,
 
and with an optional range.
     * @paramLabel _
     * @paramLabel textRange
     * @paramLabel prepare
     */
    constructor<ID>(param1: SwiftUI.LocalizedStringKey, textRange: Swift.Range<Swift.String.Index>, prepare: (param0: void)=> void);
    /**
     * Create a Rotor entry with a specific label, identifier and namespace,
 
and with an optional range.
     * @paramLabel _
     * @paramLabel textRange
     * @paramLabel prepare
     */
    constructor<ID = Swift.Never, L>(param1: L, textRange: Swift.Range<Swift.String.Index>, prepare: (param0: void)=> void);
    /**
     * The internal content of this 
.
     */
    body: Swift.Never
}