export * from "./Builder"

import * as Foundation from 'Foundation';
import * as AppIntents from 'AppIntents';

export class IntentItem<Value>{
    value: Value
    description: AppIntents.DisplayRepresentation
    /**
     * @paramLabel _
     * @paramLabel title
     * @paramLabel subtitle
     * @paramLabel image
     */
    constructor<Value>(param1: Value, title: Foundation.LocalizedStringResource, subtitle: Foundation.LocalizedStringResource, image: AppIntents.DisplayRepresentation.Image);
}