import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as BackgroundAssets from 'BackgroundAssets';

export class BADownload extends ObjectiveC.NSObject{
    state: BackgroundAssets.BADownloadState
    identifier: Swift.String
    uniqueIdentifier: Swift.String
    priority: BackgroundAssets.BADownloaderPriority
}