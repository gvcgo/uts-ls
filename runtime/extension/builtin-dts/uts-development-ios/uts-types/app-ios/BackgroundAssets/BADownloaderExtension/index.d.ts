import * as Foundation from 'Foundation';
import * as BackgroundAssets from 'BackgroundAssets';
import * as Swift from 'Swift';

export interface BADownloaderExtension<BADownloaderExtension> extends AppExtension{
    /**
     * @paramLabel for
     * @paramLabel manifestURL
     * @paramLabel extensionInfo
     */
    downloads<BADownloaderExtension>(_for: BackgroundAssets.BAContentRequest, manifestURL: Foundation.URL, extensionInfo: BackgroundAssets.BAAppExtensionInfo): Swift.Set<BackgroundAssets.BADownload>;
    /**
     * @paramLabel _
     * @paramLabel didReceive
     */
    backgroundDownload<BADownloaderExtension>(param1: BackgroundAssets.BADownload, didReceive: Foundation.URLAuthenticationChallenge): [Foundation.URLSession.AuthChallengeDisposition, Foundation.URLCredential];
    /**
     * @paramLabel _
     * @paramLabel failedWithError
     */
    backgroundDownload<BADownloaderExtension>(param1: BackgroundAssets.BADownload, failedWithError: Error): void;
    /**
     * @paramLabel _
     * @paramLabel finishedWithFileURL
     */
    backgroundDownload<BADownloaderExtension>(param1: BackgroundAssets.BADownload, finishedWithFileURL: Foundation.URL): void;
    extensionWillTerminate<BADownloaderExtension>(): void;
    /**
     * @paramLabel for
     * @paramLabel manifestURL
     * @paramLabel extensionInfo
     */
    downloads<BADownloaderExtension>(_for: BackgroundAssets.BAContentRequest, manifestURL: Foundation.URL, extensionInfo: BackgroundAssets.BAAppExtensionInfo): Swift.Set<BackgroundAssets.BADownload>;
    /**
     * @paramLabel _
     * @paramLabel didReceive
     */
    backgroundDownload<BADownloaderExtension>(param1: BackgroundAssets.BADownload, didReceive: Foundation.URLAuthenticationChallenge): [Foundation.URLSession.AuthChallengeDisposition, Foundation.URLCredential];
    /**
     * @paramLabel _
     * @paramLabel failedWithError
     */
    backgroundDownload<BADownloaderExtension>(param1: BackgroundAssets.BADownload, failedWithError: Error): void;
    /**
     * @paramLabel _
     * @paramLabel finishedWithFileURL
     */
    backgroundDownload<BADownloaderExtension>(param1: BackgroundAssets.BADownload, finishedWithFileURL: Foundation.URL): void;
    extensionWillTerminate<BADownloaderExtension>(): void;
    configuration: some
}