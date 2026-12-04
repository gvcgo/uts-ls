export * from "./StringInterpolation"

import * as Swift from 'Swift';
import * as AppIntents from 'AppIntents';

export class AppShortcutPhrase<Intent>{
    /**
     * @paramLabel _
     */
    constructor<Intent>(param1: Swift.String);
    /**
     * @paramLabel stringLiteral
     */
    constructor<Intent>(stringLiteral: Swift.String);
    /**
     * @paramLabel stringInterpolation
     */
    constructor<Intent>(stringInterpolation: AppIntents.AppShortcutPhrase);
}