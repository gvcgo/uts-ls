export * from "./Builder"

import * as Foundation from 'Foundation';
import * as AppIntents from 'AppIntents';

export class IntentItemSection<Result>{
    description: AppIntents.DisplayRepresentation
    items: AppIntents.IntentItem<Result>[]
    /**
     * @paramLabel items
     */
    constructor<Result>(items: AppIntents.IntentItem<Result>[]);
    /**
     * @paramLabel title
     * @paramLabel items
     */
    constructor<Result>(title: Foundation.LocalizedStringResource, items: AppIntents.IntentItem<Result>[]);
    /**
     * @paramLabel _
     * @paramLabel itemsBuilder
     */
    constructor<Result>(param1: Foundation.LocalizedStringResource, itemsBuilder: (param0: void)=> AppIntents.IntentItem<Result>[]);
    /**
     * @paramLabel _
     * @paramLabel subtitle
     * @paramLabel image
     * @paramLabel itemsBuilder
     */
    constructor<Result>(param1: Foundation.LocalizedStringResource, subtitle: Foundation.LocalizedStringResource, image: AppIntents.DisplayRepresentation.Image, itemsBuilder: (param0: void)=> AppIntents.IntentItem<Result>[]);
}