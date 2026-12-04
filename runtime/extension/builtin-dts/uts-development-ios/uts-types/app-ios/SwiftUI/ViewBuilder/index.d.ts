import * as SwiftUI from 'SwiftUI';

/**
 * A custom parameter attribute that constructs views from closures.
 */
export class ViewBuilder{
    /**
     * Builds an empty view from a block containing no statements.
     */
    static buildBlock(): SwiftUI.EmptyView;
    /**
     * Builds an empty view from a block containing no statements.
     * @paramLabel _
     */
    static buildBlock<Content>(param1: Content): Content;
    /**
     * @paramLabel _
     */
    static buildIf<Content>(param1: Content): Content;
    /**
     * @paramLabel first
     */
    static buildEither<TrueContent, FalseContent>(first: TrueContent): SwiftUI._ConditionalContent<TrueContent, FalseContent>;
    /**
     * @paramLabel second
     */
    static buildEither<TrueContent, FalseContent>(second: FalseContent): SwiftUI._ConditionalContent<TrueContent, FalseContent>;
    /**
     * @paramLabel _
     */
    static buildLimitedAvailability<Content>(param1: Content): SwiftUI.AnyView;
    /**
     * Builds an empty view from a block containing no statements.
     * @paramLabel _
     * @paramLabel _
     */
    static buildBlock<C0, C1>(param1: C0, param2: C1): SwiftUI.TupleView;
    /**
     * Builds an empty view from a block containing no statements.
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    static buildBlock<C0, C1, C2>(param1: C0, param2: C1, param3: C2): SwiftUI.TupleView;
    /**
     * Builds an empty view from a block containing no statements.
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    static buildBlock<C0, C1, C2, C3>(param1: C0, param2: C1, param3: C2, param4: C3): SwiftUI.TupleView;
    /**
     * Builds an empty view from a block containing no statements.
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    static buildBlock<C0, C1, C2, C3, C4>(param1: C0, param2: C1, param3: C2, param4: C3, param5: C4): SwiftUI.TupleView;
    /**
     * Builds an empty view from a block containing no statements.
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    static buildBlock<C0, C1, C2, C3, C4, C5>(param1: C0, param2: C1, param3: C2, param4: C3, param5: C4, param6: C5): SwiftUI.TupleView;
    /**
     * Builds an empty view from a block containing no statements.
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    static buildBlock<C0, C1, C2, C3, C4, C5, C6>(param1: C0, param2: C1, param3: C2, param4: C3, param5: C4, param6: C5, param7: C6): SwiftUI.TupleView;
    /**
     * Builds an empty view from a block containing no statements.
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    static buildBlock<C0, C1, C2, C3, C4, C5, C6, C7>(param1: C0, param2: C1, param3: C2, param4: C3, param5: C4, param6: C5, param7: C6, param8: C7): SwiftUI.TupleView;
    /**
     * Builds an empty view from a block containing no statements.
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
    static buildBlock<C0, C1, C2, C3, C4, C5, C6, C7, C8>(param1: C0, param2: C1, param3: C2, param4: C3, param5: C4, param6: C5, param7: C6, param8: C7, param9: C8): SwiftUI.TupleView;
    /**
     * Builds an empty view from a block containing no statements.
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
    static buildBlock<C0, C1, C2, C3, C4, C5, C6, C7, C8, C9>(param1: C0, param2: C1, param3: C2, param4: C3, param5: C4, param6: C5, param7: C6, param8: C7, param9: C8, param10: C9): SwiftUI.TupleView;
}