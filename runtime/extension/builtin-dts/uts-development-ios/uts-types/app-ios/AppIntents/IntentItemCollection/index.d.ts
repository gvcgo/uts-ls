import * as Result from 'Result';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as AppIntents from 'AppIntents';

export class IntentItemCollection<Result>{
    sections: AppIntents.IntentItemSection<Result>[]
    promptLabel: Foundation.LocalizedStringResource
    usesIndexedCollation: Swift.Bool
    /**
     * @paramLabel promptLabel
     * @paramLabel usesIndexedCollation
     * @paramLabel sectionsBuilder
     */
    constructor<Result>(promptLabel: Foundation.LocalizedStringResource, usesIndexedCollation: Swift.Bool, sectionsBuilder: (param0: void)=> AppIntents.IntentItemSection<Result>[]);
    /**
     * @paramLabel promptLabel
     * @paramLabel usesIndexedCollation
     * @paramLabel items
     */
    constructor<Result>(promptLabel: Foundation.LocalizedStringResource, usesIndexedCollation: Swift.Bool, items: Result[]);
    /**
     * @paramLabel promptLabel
     * @paramLabel usesIndexedCollation
     * @paramLabel sections
     */
    constructor<Result>(promptLabel: Foundation.LocalizedStringResource, usesIndexedCollation: Swift.Bool, sections: AppIntents.IntentItemSection<Result>[]);
    items: Result.ValueType[]
    static empty: AppIntents.IntentItemCollection<Result>
}