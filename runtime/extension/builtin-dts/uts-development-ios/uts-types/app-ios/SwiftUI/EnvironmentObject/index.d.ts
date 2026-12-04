export * from "./Wrapper"

import * as Combine from 'Combine';
import * as SwiftUI from 'SwiftUI';

/**
 * A property wrapper type for an observable object supplied by a parent or
 
ancestor view.
 */
export class EnvironmentObject<ObjectType>{
    /**
     * The underlying value referenced by the environment object.
     */
    wrappedValue: ObjectType
    /**
     * A projection of the environment object that creates bindings to its
 
properties using dynamic member lookup.
     */
    projectedValue: SwiftUI.EnvironmentObject
    /**
     * Creates an environment object.
     */
    constructor<ObjectType>();
}