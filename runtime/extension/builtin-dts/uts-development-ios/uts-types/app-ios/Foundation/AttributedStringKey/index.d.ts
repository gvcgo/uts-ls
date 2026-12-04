import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * A type that defines an attribute’s name and type.
 */
export interface AttributedStringKey<Self.Value>{
    /**
     * The name of the key.
     */
    /**
     * A textual representation of the instance.
     */
    description: Swift.String
}

export namespace AttributedStringKey{
    export var name: Swift.String
    export var runBoundaries: Foundation.AttributedString.AttributeRunBoundaries
    export var inheritedByAddedText: Swift.Bool
    export var invalidationConditions: Swift.Set<Foundation.AttributedString.AttributeInvalidationCondition>
    export var runBoundaries: Foundation.AttributedString.AttributeRunBoundaries
    export var inheritedByAddedText: Swift.Bool
    export var invalidationConditions: Swift.Set<Foundation.AttributedString.AttributeInvalidationCondition>
}