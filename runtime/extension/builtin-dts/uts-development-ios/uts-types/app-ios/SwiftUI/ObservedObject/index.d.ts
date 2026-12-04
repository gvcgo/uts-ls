export * from "./Wrapper"

import * as Combine from 'Combine';
import * as SwiftUI from 'SwiftUI';

/**
 * A property wrapper type that subscribes to an observable object and
 
invalidates a view whenever the observable object changes.
 */
export class ObservedObject<ObjectType>{
    /**
     * Creates an observed object with an initial value.
     * @paramLabel initialValue
     */
    constructor<ObjectType>(initialValue: ObjectType);
    /**
     * Creates an observed object with an initial value.
     * @paramLabel wrappedValue
     */
    constructor<ObjectType>(wrappedValue: ObjectType);
    /**
     * The underlying value referenced by the observed object.
     */
    wrappedValue: ObjectType
    /**
     * A projection of the observed object that creates bindings to its
 
properties using dynamic member lookup.
     */
    projectedValue: SwiftUI.ObservedObject
}