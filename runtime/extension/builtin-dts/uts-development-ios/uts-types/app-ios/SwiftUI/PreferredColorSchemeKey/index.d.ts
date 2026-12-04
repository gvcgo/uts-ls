import * as SwiftUI from 'SwiftUI';

/**
 * A key for specifying the preferred color scheme.
 */
export class PreferredColorSchemeKey{
    /**
     * Combines a sequence of values by modifying the previously-accumulated
 
value with the result of a closure that provides the next value.
     * @paramLabel value
     * @paramLabel nextValue
     */
    static reduce(value: SwiftUI.ColorScheme, nextValue: (param0: void)=> SwiftUI.ColorScheme): void;
}