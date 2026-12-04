import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTROtaSoftwareUpdateRequestorClusterDownloadErrorEvent extends ObjectiveC.NSObject{
    softwareVersion: Foundation.NSNumber
    bytesDownloaded: Foundation.NSNumber
    progressPercent: Foundation.NSNumber
    platformCode: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}