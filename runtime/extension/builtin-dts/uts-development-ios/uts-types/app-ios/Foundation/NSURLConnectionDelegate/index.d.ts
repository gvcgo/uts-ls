import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A protocol that delegates of a URL connection implement to receive status about and provide feedback to the connection object.
 */
export interface NSURLConnectionDelegate<NSURLConnectionDelegate> extends NSObjectProtocol{
    /**
     * Sent when a connection fails to load its request successfully.
     * @paramLabel _
     * @paramLabel didFailWithError
     */
    connection<NSURLConnectionDelegate>(param1: Foundation.NSURLConnection, didFailWithError: Error): void;
    /**
     * Sent to determine whether the URL loader should use the credential storage for authenticating the connection.
     * @paramLabel _
     */
    connectionShouldUseCredentialStorage<NSURLConnectionDelegate>(param1: Foundation.NSURLConnection): Swift.Bool;
    /**
     * Sent when a connection fails to load its request successfully.
     * @paramLabel _
     * @paramLabel willSendRequestFor
     */
    connection<NSURLConnectionDelegate>(param1: Foundation.NSURLConnection, willSendRequestFor: Foundation.URLAuthenticationChallenge): void;
    /**
     * Sent when a connection fails to load its request successfully.
     * @paramLabel _
     * @paramLabel canAuthenticateAgainstProtectionSpace
     */
    connection<NSURLConnectionDelegate>(param1: Foundation.NSURLConnection, canAuthenticateAgainstProtectionSpace: Foundation.URLProtectionSpace): Swift.Bool;
    /**
     * Sent when a connection fails to load its request successfully.
     * @paramLabel _
     * @paramLabel didReceive
     */
    connection<NSURLConnectionDelegate>(param1: Foundation.NSURLConnection, didReceive: Foundation.URLAuthenticationChallenge): void;
    /**
     * Sent when a connection fails to load its request successfully.
     * @paramLabel _
     * @paramLabel didCancel
     */
    connection<NSURLConnectionDelegate>(param1: Foundation.NSURLConnection, didCancel: Foundation.URLAuthenticationChallenge): void;
}