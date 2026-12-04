import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * A single entry in a player item's access log.
 */
export class AVPlayerItemAccessLogEvent extends ObjectiveC.NSObject{
    /**
     * The number of media read requests from the server to this client.
     */
    numberOfMediaRequests: Swift.Int
    /**
     * The date and time at which playback began for this event.
     */
    playbackStartDate: Foundation.Date
    /**
     * The URI of the playback item.
     */
    uri: Swift.String
    /**
     * The IP address of the server that was the source of the last delivered media segment.
     */
    serverAddress: Swift.String
    /**
     * A count of changes to the server address over the last uninterrupted period of playback.
     */
    numberOfServerAddressChanges: Swift.Int
    /**
     * A GUID that identifies the playback session.
     */
    playbackSessionID: Swift.String
    /**
     * The offset, in seconds, in the playlist where the last uninterrupted period of playback began.
     */
    playbackStartOffset: Swift.Double
    /**
     * The accumulated duration, in seconds, of the media segments downloaded.
     */
    segmentsDownloadedDuration: Swift.Double
    /**
     * The accumulated duration, in seconds, of the media played.
     */
    durationWatched: Swift.Double
    /**
     * The total number of playback stalls encountered.
     */
    numberOfStalls: Swift.Int
    /**
     * The accumulated number of bytes transferred by the item.
     */
    numberOfBytesTransferred: Swift.Int64
    /**
     * The accumulated duration, in seconds, of active network transfer of bytes.
     */
    transferDuration: Swift.Double
    /**
     * The empirical throughput, in bits per second, across all media downloaded.
     */
    observedBitrate: Swift.Double
    /**
     * The throughput, in bits per second, required to play the stream, as advertised by the server.
     */
    indicatedBitrate: Swift.Double
    /**
     * The average throughput, in bits per second, required to play the stream, as advertised by the server.
     */
    indicatedAverageBitrate: Swift.Double
    /**
     * The video track’s average bit rate, in bits per second.
     */
    averageVideoBitrate: Swift.Double
    /**
     * The audio track’s average bit rate, in bits per second.
     */
    averageAudioBitrate: Swift.Double
    /**
     * The total number of dropped video frames
     */
    numberOfDroppedVideoFrames: Swift.Int
    /**
     * The accumulated duration, in seconds, until the player item is ready to play.
     */
    startupTime: Swift.Double
    /**
     * The total number of times that downloading the segments took too long.
     */
    downloadOverdue: Swift.Int
    /**
     * The maximum observed segment download bit rate.
     */
    observedMaxBitrate: Swift.Double
    /**
     * The minimum observed segment download bit rate.
     */
    observedMinBitrate: Swift.Double
    /**
     * The standard deviation of the observed segment download bit rates.
     */
    observedBitrateStandardDeviation: Swift.Double
    /**
     * The playback type.
     */
    playbackType: Swift.String
    /**
     * The number of network read requests over a WWAN.
     */
    mediaRequestsWWAN: Swift.Int
    /**
     * The bandwidth value that causes a switch, up or down, in the item's quality being played.
     */
    switchBitrate: Swift.Double
}