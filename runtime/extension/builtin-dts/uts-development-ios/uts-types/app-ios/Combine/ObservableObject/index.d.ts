import * as Combine from 'Combine';
import * as Self from 'Self';

export interface ObservableObject<ObservableObject, Self.ObjectWillChangePublisher>{
    /**
     * A publisher that emits before the object has changed.
     */
    objectWillChange: Self.ObjectWillChangePublisher
    /**
     * A publisher that emits before the object has changed.
     */
    objectWillChange: Combine.ObservableObjectPublisher
}