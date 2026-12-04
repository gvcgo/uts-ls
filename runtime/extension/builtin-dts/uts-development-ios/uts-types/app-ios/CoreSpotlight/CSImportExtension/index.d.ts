import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreSpotlight from 'CoreSpotlight';

/**
 * An object that provides searchable attributes for file types that the app supports.
 */
export class CSImportExtension extends ObjectiveC.NSObject{
    /**
     * Provides searchable attributes for a file at the specified URL.
     * @paramLabel _
     * @paramLabel forFileAt
     */
    update(param1: CoreSpotlight.CSSearchableItemAttributeSet, forFileAt: Foundation.URL): void;
    constructor();
}