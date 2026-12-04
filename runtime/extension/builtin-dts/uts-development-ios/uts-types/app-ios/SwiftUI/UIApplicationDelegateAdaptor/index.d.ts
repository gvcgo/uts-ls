import * as Combine from 'Combine';
import * as UIKit from 'UIKit';
import * as ObjectiveC from 'ObjectiveC';
import * as SwiftUI from 'SwiftUI';

/**
 * A property wrapper type that you use to create a UIKit app delegate.
 */
export class UIApplicationDelegateAdaptor<DelegateType>{
    /**
     * The underlying app delegate.
     */
    wrappedValue: DelegateType
    /**
     * Creates a UIKit app delegate adaptor using a delegate that’s
 
an observable object.
     * @paramLabel _
     */
    constructor<DelegateType>(param1: DelegateType);
    /**
     * Creates a UIKit app delegate adaptor using a delegate that’s
 
an observable object.
     * @paramLabel _
     */
    constructor<DelegateType>(param1: DelegateType);
    /**
     * A projection of the observed object that provides bindings to its
 
properties.
     */
    projectedValue: SwiftUI.ObservedObject
}