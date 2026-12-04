import * as SwiftUI from 'SwiftUI';

/**
 * Constructs command sets from multi-expression closures. Like 
,
 
it supports up to ten expressions in the closure body.
 */
export class CommandsBuilder{
    /**
     * Builds an empty command set from a block containing no statements.
     */
    static buildBlock(): SwiftUI.EmptyCommands;
    /**
     * Builds an empty command set from a block containing no statements.
     * @paramLabel _
     */
    static buildBlock<C>(param1: C): C;
    /**
     * @paramLabel _
     */
    static buildIf<C>(param1: C): C;
    /**
     * @paramLabel first
     */
    static buildEither<T, F>(first: T): SwiftUI._ConditionalContent<T, F>;
    /**
     * @paramLabel second
     */
    static buildEither<T, F>(second: F): SwiftUI._ConditionalContent<T, F>;
    /**
     * @paramLabel _
     */
    static buildLimitedAvailability<C>(param1: C): some;
    /**
     * Builds an empty command set from a block containing no statements.
     * @paramLabel _
     * @paramLabel _
     */
    static buildBlock<C0, C1>(param1: C0, param2: C1): some;
    /**
     * Builds an empty command set from a block containing no statements.
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    static buildBlock<C0, C1, C2>(param1: C0, param2: C1, param3: C2): some;
    /**
     * Builds an empty command set from a block containing no statements.
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    static buildBlock<C0, C1, C2, C3>(param1: C0, param2: C1, param3: C2, param4: C3): some;
    /**
     * Builds an empty command set from a block containing no statements.
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    static buildBlock<C0, C1, C2, C3, C4>(param1: C0, param2: C1, param3: C2, param4: C3, param5: C4): some;
    /**
     * Builds an empty command set from a block containing no statements.
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    static buildBlock<C0, C1, C2, C3, C4, C5>(param1: C0, param2: C1, param3: C2, param4: C3, param5: C4, param6: C5): some;
    /**
     * Builds an empty command set from a block containing no statements.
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
     * Builds an empty command set from a block containing no statements.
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
     * Builds an empty command set from a block containing no statements.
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
     * Builds an empty command set from a block containing no statements.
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