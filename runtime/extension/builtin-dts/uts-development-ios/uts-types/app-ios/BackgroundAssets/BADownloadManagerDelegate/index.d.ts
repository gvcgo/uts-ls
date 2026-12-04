import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as BackgroundAssets from 'BackgroundAssets';

export interface BADownloadManagerDelegate<BADownloadManagerDelegate> extends NSObjectProtocol{
    /**
     * @paramLabel _
     */
    downloadDidBegin<BADownloadManagerDelegate>(param1: BackgroundAssets.BADownload): void;
    /**
     * @paramLabel _
     */
    downloadDidPause<BADownloadManagerDelegate>(param1: BackgroundAssets.BADownload): void;
    /**
     * @paramLabel _
     * @paramLabel didWriteBytes
     * @paramLabel totalBytesWritten
     * @paramLabel totalBytesExpectedToWrite
     */
    download<BADownloadManagerDelegate>(param1: BackgroundAssets.BADownload, didWriteBytes: Swift.Int64, totalBytesWritten: Swift.Int64, totalBytesExpectedToWrite: Swift.Int64): void;
    /**
     * @paramLabel _
     * @paramLabel didReceive
     * @paramLabel completionHandler
     */
    download<BADownloadManagerDelegate>(param1: BackgroundAssets.BADownload, didReceive: Foundation.URLAuthenticationChallenge, completionHandler: (param0: [Foundation.URLSession.AuthChallengeDisposition, Foundation.URLCredential])=> void): void;
    /**
     * @paramLabel _
     * @paramLabel didReceive
     */
    download<BADownloadManagerDelegate>(param1: BackgroundAssets.BADownload, didReceive: Foundation.URLAuthenticationChallenge): [Foundation.URLSession.AuthChallengeDisposition, Foundation.URLCredential];
    /**
     * @paramLabel _
     * @paramLabel failedWithError
     */
    download<BADownloadManagerDelegate>(param1: BackgroundAssets.BADownload, failedWithError: Error): void;
    /**
     * @paramLabel _
     * @paramLabel finishedWithFileURL
     */
    download<BADownloadManagerDelegate>(param1: BackgroundAssets.BADownload, finishedWithFileURL: Foundation.URL): void;
}