import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as AppIntents from 'AppIntents';

export class AppShortcut{
    /**
     * @paramLabel intent
     * @paramLabel phrases
     * @paramLabel shortTitle
     * @paramLabel systemImageName
     */
    constructor<Intent>(intent: Intent, phrases: AppIntents.AppShortcutPhrase<Intent>[], shortTitle: Foundation.LocalizedStringResource, systemImageName: Swift.String);
}