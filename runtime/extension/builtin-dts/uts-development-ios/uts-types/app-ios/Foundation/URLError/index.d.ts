export * from "./NetworkUnavailableReason"
export * from "./BackgroundTaskCancelledReason"
export * from "./Code"

import * as Security from 'Security';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * Error codes returned by URL loading APIs.
 */
export class URLError{
    /**
     * The domain of the URL error.
     */
    static errorDomain: Swift.String
    /**
     * The hash value.
     */
    hashValue: Swift.Int
    /**
     * The URL which caused a load to fail.
     */
    failingURL: Foundation.URL
    /**
     * The string for the URL which caused a load to fail.
     */
    failureURLString: Swift.String
    /**
     * The state of a failed SSL handshake.
     */
    failureURLPeerTrust: Security.SecTrust
    /**
     * The reason for canceling a background task.
     */
    backgroundTaskCancelledReason: Foundation.URLError.BackgroundTaskCancelledReason
    /**
     * The reason the network was unavailable for a task.
     */
    networkUnavailableReason: Foundation.URLError.NetworkUnavailableReason
    /**
     * An opaque data object used to resume a failed download task.
     */
    downloadTaskResumeData: Foundation.Data
    /**
     * The URL Loading System encountered an error that it can’t interpret.  
     */
    static unknown: Foundation.URLError.Code
    /**
     * An asynchronous load has been canceled.
     */
    static cancelled: Foundation.URLError.Code
    /**
     * A malformed URL prevented a URL request from being initiated.
     */
    static badURL: Foundation.URLError.Code
    /**
     * An asynchronous operation timed out.
     */
    static timedOut: Foundation.URLError.Code
    /**
     * A properly formed URL couldn’t be handled by the framework.
     */
    static unsupportedURL: Foundation.URLError.Code
    /**
     * The host name for a URL couldn’t be resolved.
     */
    static cannotFindHost: Foundation.URLError.Code
    /**
     * An attempt to connect to a host failed.
     */
    static cannotConnectToHost: Foundation.URLError.Code
    /**
     * A client or server connection was severed in the middle of an in-progress load.
     */
    static networkConnectionLost: Foundation.URLError.Code
    /**
     * The host address couldn’t be found via DNS lookup.
     */
    static dnsLookupFailed: Foundation.URLError.Code
    /**
     * A redirect loop has been detected or the threshold for number of allowable redirects has been exceeded (currently 16).
     */
    static httpTooManyRedirects: Foundation.URLError.Code
    /**
     * A requested resource couldn’t be retrieved.
     */
    static resourceUnavailable: Foundation.URLError.Code
    /**
     * A network resource was requested, but an internet connection hasn’t been established and can’t be established automatically.
     */
    static notConnectedToInternet: Foundation.URLError.Code
    /**
     * A redirect was specified by way of server response code, but the server didn’t accompany this code with a redirect URL.
     */
    static redirectToNonExistentLocation: Foundation.URLError.Code
    /**
     * The URL Loading System received bad data from the server.
     */
    static badServerResponse: Foundation.URLError.Code
    /**
     * An asynchronous request for authentication has been canceled by the user.
     */
    static userCancelledAuthentication: Foundation.URLError.Code
    /**
     * Authentication is required to access a resource.
     */
    static userAuthenticationRequired: Foundation.URLError.Code
    /**
     * A server reported that a URL has a non-zero content length, but terminated the network connection gracefully without sending any data.
     */
    static zeroByteResource: Foundation.URLError.Code
    /**
     * Content data received during a connection request couldn’t be decoded for a known content encoding.
     */
    static cannotDecodeRawData: Foundation.URLError.Code
    /**
     * Content data received during a connection request had an unknown content encoding.
     */
    static cannotDecodeContentData: Foundation.URLError.Code
    /**
     * A task couldn’t parse a response.
     */
    static cannotParseResponse: Foundation.URLError.Code
    /**
     * App Transport Security disallowed a connection because there is no secure network connection.
     */
    static appTransportSecurityRequiresSecureConnection: Foundation.URLError.Code
    /**
     * The specified file doesn’t exist.
     */
    static fileDoesNotExist: Foundation.URLError.Code
    /**
     * A request for an FTP file resulted in the server responding that the file is not a plain file, but a directory.
     */
    static fileIsDirectory: Foundation.URLError.Code
    /**
     * A resource couldn’t be read because of insufficient permissions.
     */
    static noPermissionsToReadFile: Foundation.URLError.Code
    /**
     * The length of the resource data exceeds the maximum allowed.
     */
    static dataLengthExceedsMaximum: Foundation.URLError.Code
    /**
     * An attempt to establish a secure connection failed for reasons that can’t be expressed more specifically.
     */
    static secureConnectionFailed: Foundation.URLError.Code
    /**
     * A server certificate is expired, or is not yet valid.
     */
    static serverCertificateHasBadDate: Foundation.URLError.Code
    /**
     * A server certificate was signed by a root server that isn’t trusted.
     */
    static serverCertificateUntrusted: Foundation.URLError.Code
    /**
     * A server certificate wasn’t signed by any root server.
     */
    static serverCertificateHasUnknownRoot: Foundation.URLError.Code
    /**
     * A server certificate isn’t valid yet.
     */
    static serverCertificateNotYetValid: Foundation.URLError.Code
    /**
     * A server certificate was rejected.
     */
    static clientCertificateRejected: Foundation.URLError.Code
    /**
     * A client certificate was required to authenticate an SSL connection during a request.
     */
    static clientCertificateRequired: Foundation.URLError.Code
    /**
     * A request to load an item only from the cache could not be satisfied.
     */
    static cannotLoadFromNetwork: Foundation.URLError.Code
    /**
     * A download task couldn’t create the downloaded file on disk because of an I/O failure.
     */
    static cannotCreateFile: Foundation.URLError.Code
    /**
     * A download task was unable to open the downloaded file on disk.
     */
    static cannotOpenFile: Foundation.URLError.Code
    /**
     * A download task couldn’t close the downloaded file on disk.
     */
    static cannotCloseFile: Foundation.URLError.Code
    /**
     * A download task was unable to write to the downloaded file on disk.
     */
    static cannotWriteToFile: Foundation.URLError.Code
    /**
     * A download task was unable to remove a downloaded file from disk.
     */
    static cannotRemoveFile: Foundation.URLError.Code
    /**
     * A download task was unable to move a downloaded file on disk.
     */
    static cannotMoveFile: Foundation.URLError.Code
    /**
     * A download task failed to decode an encoded file during the download.
     */
    static downloadDecodingFailedMidStream: Foundation.URLError.Code
    /**
     * A download task failed to decode an encoded file after downloading.
     */
    static downloadDecodingFailedToComplete: Foundation.URLError.Code
    /**
     * The attempted connection required activating a data context while roaming, but international roaming is disabled.
     */
    static internationalRoamingOff: Foundation.URLError.Code
    /**
     * A connection was attempted while a phone call is active on a network that doesn’t support simultaneous phone and data communication, such as EDGE or GPRS.
     */
    static callIsActive: Foundation.URLError.Code
    /**
     * The cellular network disallowed a connection.
     */
    static dataNotAllowed: Foundation.URLError.Code
    /**
     * A body stream is needed but the client didn’t provide one.  
     */
    static requestBodyStreamExhausted: Foundation.URLError.Code
    /**
     * The shared container identifier of the URL session configuration is needed but hasn’t been set.
     */
    static backgroundSessionRequiresSharedContainer: Foundation.URLError.Code
    /**
     * An app or app extension attempted to connect to a background session that is already connected to a process.
     */
    static backgroundSessionInUseByAnotherProcess: Foundation.URLError.Code
    /**
     * The app is suspended or exits while a background data task is processing.
     */
    static backgroundSessionWasDisconnected: Foundation.URLError.Code
}