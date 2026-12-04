import * as SwiftUI from 'SwiftUI';

/**
 * A custom attribute that constructs a widget bundle’s body.
 */
export class WidgetBundleBuilder{
    /**
     * Builds an empty Widget from a block containing no statements, 
.
     */
    static buildBlock(): some;
    /**
     * Builds an empty Widget from a block containing no statements, 
.
     * @paramLabel _
     */
    static buildBlock<Content>(param1: Content): some;
    /**
     * Provides support for “if” statements in multi-statement closures,
 
producing an optional widget that is visible only when the condition
 
evaluates to 
.
     * @paramLabel _
     */
    static buildOptional(param1: (SwiftUI.Widget)): some;
    /**
     * Provides support for “if” statements with 
 clauses in
 
multi-statement closures, producing conditional content for the “then”
 
branch, i.e. the conditionally-available branch.
     * @paramLabel _
     */
    static buildLimitedAvailability(param1: some): SwiftUI.Widget;
    /**
     * Builds an empty Widget from a block containing no statements, 
.
     * @paramLabel _
     * @paramLabel _
     */
    static buildBlock<C0, C1>(param1: C0, param2: C1): some;
    /**
     * Builds an empty Widget from a block containing no statements, 
.
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    static buildBlock<C0, C1, C2>(param1: C0, param2: C1, param3: C2): some;
    /**
     * Builds an empty Widget from a block containing no statements, 
.
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    static buildBlock<C0, C1, C2, C3>(param1: C0, param2: C1, param3: C2, param4: C3): some;
    /**
     * Builds an empty Widget from a block containing no statements, 
.
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    static buildBlock<C0, C1, C2, C3, C4>(param1: C0, param2: C1, param3: C2, param4: C3, param5: C4): some;
    /**
     * Builds an empty Widget from a block containing no statements, 
.
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    static buildBlock<C0, C1, C2, C3, C4, C5>(param1: C0, param2: C1, param3: C2, param4: C3, param5: C4, param6: C5): some;
    /**
     * Builds an empty Widget from a block containing no statements, 
.
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    static buildBlock<C0, C1, C2, C3, C4, C5, C6>(param1: C0, param2: C1, param3: C2, param4: C3, param5: C4, param6: C5, param7: C6): some;
    /**
     * Builds an empty Widget from a block containing no statements, 
.
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    static buildBlock<C0, C1, C2, C3, C4, C5, C6, C7>(param1: C0, param2: C1, param3: C2, param4: C3, param5: C4, param6: C5, param7: C6, param8: C7): some;
    /**
     * Builds an empty Widget from a block containing no statements, 
.
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    static buildBlock<C0, C1, C2, C3, C4, C5, C6, C7, C8>(param1: C0, param2: C1, param3: C2, param4: C3, param5: C4, param6: C5, param7: C6, param8: C7, param9: C8): some;
    /**
     * Builds an empty Widget from a block containing no statements, 
.
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    static buildBlock<C0, C1, C2, C3, C4, C5, C6, C7, C8, C9>(param1: C0, param2: C1, param3: C2, param4: C3, param5: C4, param6: C5, param7: C6, param8: C7, param9: C8, param10: C9): some;
}