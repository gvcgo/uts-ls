import * as SwiftUI from 'SwiftUI';
import * as Self from 'Self';

export interface PreferenceKey{
    /**
     * The default value of the preference.
     */
    /**
     * Combines a sequence of values by modifying the previously-accumulated
 
value with the result of a closure that provides the next value.
     * @paramLabel value
     * @paramLabel nextValue
     */
    /**
     * The default value of the preference.
     */
}

export namespace PreferenceKey{
    export var defaultValue: Self.Value
    export function reduce<PreferenceKey>(value: Self.Value, nextValue: (param0: void)=> Self.Value): void;
    export var defaultValue: Self.Value
}