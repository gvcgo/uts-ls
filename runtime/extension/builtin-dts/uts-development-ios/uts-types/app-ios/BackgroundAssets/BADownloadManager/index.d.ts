import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as BackgroundAssets from 'BackgroundAssets';

export class BADownloadManager extends ObjectiveC.NSObject{
    static shared: BackgroundAssets.BADownloadManager
    delegate: BackgroundAssets.BADownloadManagerDelegate
    /**
     * @paramLabel completionHandler
     */
    fetchCurrentDownloads(completionHandler: (param0: [BackgroundAssets.BADownload[], Error])=> void): void;
    currentDownloads: BackgroundAssets.BADownload[]
    /**
     * @paramLabel _
     */
    scheduleDownload(param1: BackgroundAssets.BADownload): void;
    /**
     * @paramLabel _
     */
    withExclusiveControl(param1: (param0: [Swift.Bool, Error])=> void): void;
    /**
     * @paramLabel beforeDate
     * @paramLabel perform
     */
    withExclusiveControl(beforeDate: Foundation.Date, perform: (param0: [Swift.Bool, Error])=> void): void;
    /**
     * @paramLabel _
     */
    startForegroundDownload(param1: BackgroundAssets.BADownload): void;
    /**
     * @paramLabel _
     */
    cancel(param1: BackgroundAssets.BADownload): void;
}