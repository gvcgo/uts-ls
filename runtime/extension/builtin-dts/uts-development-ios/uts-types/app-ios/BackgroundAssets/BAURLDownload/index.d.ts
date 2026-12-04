import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as BackgroundAssets from 'BackgroundAssets';

export class BAURLDownload extends BackgroundAssets.BADownload{
    /**
     * @paramLabel identifier
     * @paramLabel request
     * @paramLabel applicationGroupIdentifier
     */
    constructor(identifier: Swift.String, request: Foundation.URLRequest, applicationGroupIdentifier: Swift.String);
    /**
     * @paramLabel identifier
     * @paramLabel request
     * @paramLabel applicationGroupIdentifier
     * @paramLabel priority
     */
    constructor(identifier: Swift.String, request: Foundation.URLRequest, applicationGroupIdentifier: Swift.String, priority: BackgroundAssets.BADownloaderPriority);
}