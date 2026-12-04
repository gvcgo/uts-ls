import * as Combine from 'Combine';
import * as SwiftUI from 'SwiftUI';

/**
 * A property wrapper type that instantiates an observable object.
 */
export class StateObject<ObjectType>{
    /**
     * Creates a new state object with an initial wrapped value.
     * @paramLabel wrappedValue
     */
    constructor<ObjectType>(wrappedValue: (param0: void)=> ObjectType);
    /**
     * The underlying value referenced by the state object.
     */
    wrappedValue: ObjectType
    /**
     * A projection of the state object that creates bindings to its
 
properties.
     */
    projectedValue: SwiftUI.ObservedObject
}