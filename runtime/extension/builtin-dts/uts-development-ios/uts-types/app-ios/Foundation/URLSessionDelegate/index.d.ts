import * as Foundation from 'Foundation';

/**
 * A protocol that defines methods that URL session instances call on their delegates to handle session-level events, like session life cycle changes. 
 */
export interface URLSessionDelegate<URLSessionDelegate> extends NSObjectProtocol{
    /**
     * Requests credentials from the delegate in response to a session-level authentication request from the remote server.
     * @paramLabel _
     * @paramLabel didBecomeInvalidWithError
     */
    urlSession<URLSessionDelegate>(param1: Foundation.URLSession, didBecomeInvalidWithError: Error): void;
    /**
     * Requests credentials from the delegate in response to a session-level authentication request from the remote server.
     * @paramLabel _
     * @paramLabel didReceive
     * @paramLabel completionHandler
     */
    urlSession<URLSessionDelegate>(param1: Foundation.URLSession, didReceive: Foundation.URLAuthenticationChallenge, completionHandler: (param0: [Foundation.URLSession.AuthChallengeDisposition, Foundation.URLCredential])=> void): void;
    /**
     * Requests credentials from the delegate in response to a session-level authentication request from the remote server.
     * @paramLabel _
     * @paramLabel didReceive
     */
    urlSession<URLSessionDelegate>(param1: Foundation.URLSession, didReceive: Foundation.URLAuthenticationChallenge): [Foundation.URLSession.AuthChallengeDisposition, Foundation.URLCredential];
    /**
     * Tells the delegate that all messages enqueued for a session have been delivered.
     * @paramLabel forBackgroundURLSession
     */
    urlSessionDidFinishEvents<URLSessionDelegate>(forBackgroundURLSession: Foundation.URLSession): void;
}