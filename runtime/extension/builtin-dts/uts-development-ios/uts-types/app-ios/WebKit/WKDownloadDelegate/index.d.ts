import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as WebKit from 'WebKit';

export interface WKDownloadDelegate<WKDownloadDelegate> extends NSObjectProtocol{
    /**
     * @paramLabel _
     * @paramLabel decideDestinationUsing
     * @paramLabel suggestedFilename
     * @paramLabel completionHandler
     */
    download<WKDownloadDelegate>(param1: WebKit.WKDownload, decideDestinationUsing: Foundation.URLResponse, suggestedFilename: Swift.String, completionHandler: (param0: (Foundation.URL))=> void): void;
    /**
     * @paramLabel _
     * @paramLabel decideDestinationUsing
     * @paramLabel suggestedFilename
     */
    download<WKDownloadDelegate>(param1: WebKit.WKDownload, decideDestinationUsing: Foundation.URLResponse, suggestedFilename: Swift.String): Foundation.URL;
    /**
     * @paramLabel _
     * @paramLabel willPerformHTTPRedirection
     * @paramLabel newRequest
     * @paramLabel decisionHandler
     */
    download<WKDownloadDelegate>(param1: WebKit.WKDownload, willPerformHTTPRedirection: Foundation.HTTPURLResponse, newRequest: Foundation.URLRequest, decisionHandler: (param0: (WebKit.WKDownload.RedirectPolicy))=> void): void;
    /**
     * @paramLabel _
     * @paramLabel decidedPolicyForHTTPRedirection
     * @paramLabel newRequest
     */
    download<WKDownloadDelegate>(param1: WebKit.WKDownload, decidedPolicyForHTTPRedirection: Foundation.HTTPURLResponse, newRequest: Foundation.URLRequest): WebKit.WKDownload.RedirectPolicy;
    /**
     * @paramLabel _
     * @paramLabel didReceive
     * @paramLabel completionHandler
     */
    download<WKDownloadDelegate>(param1: WebKit.WKDownload, didReceive: Foundation.URLAuthenticationChallenge, completionHandler: (param0: [Foundation.URLSession.AuthChallengeDisposition, Foundation.URLCredential])=> void): void;
    /**
     * @paramLabel _
     * @paramLabel respondTo
     */
    download<WKDownloadDelegate>(param1: WebKit.WKDownload, respondTo: Foundation.URLAuthenticationChallenge): [Foundation.URLSession.AuthChallengeDisposition, Foundation.URLCredential];
    /**
     * @paramLabel _
     */
    downloadDidFinish<WKDownloadDelegate>(param1: WebKit.WKDownload): void;
    /**
     * @paramLabel _
     * @paramLabel didFailWithError
     * @paramLabel resumeData
     */
    download<WKDownloadDelegate>(param1: WebKit.WKDownload, didFailWithError: Error, resumeData: Foundation.Data): void;
}