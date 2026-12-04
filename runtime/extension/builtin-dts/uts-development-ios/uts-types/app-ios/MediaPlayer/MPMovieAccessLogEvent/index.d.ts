import * as ObjectiveC from 'ObjectiveC';
import * as MediaPlayer from 'MediaPlayer';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * A single piece of information for a movie access log.
 */
export class MPMovieAccessLogEvent extends ObjectiveC.NSObject{
    /**
     * A count of media segments downloaded from the web server to your app.
     */
    numberOfSegmentsDownloaded: Swift.Int
    /**
     * The timestamp for when playback began for the movie log access event.
     */
    playbackStartDate: Foundation.Date
    /**
     * The URI of the playback item.
     */
    uri: Swift.String
    /**
     * The IP address of the web server that was the source of the last delivered media segment. Can be either an IPv4 or an IPv6 address.
     */
    serverAddress: Swift.String
    /**
     * A count of changes to the 
 property over the last uninterrupted period of playback.
     */
    numberOfServerAddressChanges: Swift.Int
    /**
     * A GUID that identifies the playback session. This value is used in HTTP requests.
     */
    playbackSessionID: Swift.String
    /**
     * An offset into the playlist where the last uninterrupted period of playback began, in seconds.
     */
    playbackStartOffset: Swift.Double
    /**
     * The accumulated duration of the media downloaded, in seconds.
     */
    segmentsDownloadedDuration: Swift.Double
    /**
     * The accumulated duration of the media played, in seconds.
     */
    durationWatched: Swift.Double
    /**
     * The total number of playback stalls encountered.
     */
    numberOfStalls: Swift.Int
    /**
     * The accumulated number of bytes transferred.
     */
    numberOfBytesTransferred: Swift.Int64
    /**
     * The empirical throughput across all media downloaded for the movie player, in bits per second.
     */
    observedBitrate: Swift.Double
    /**
     * The throughput required to play the stream, as advertised by the web server, in bits per second.
     */
    indicatedBitrate: Swift.Double
    /**
     * The total number of dropped video frames.
     */
    numberOfDroppedVideoFrames: Swift.Int
    constructor();
}