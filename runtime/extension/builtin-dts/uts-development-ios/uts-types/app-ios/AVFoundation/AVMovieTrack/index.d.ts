import * as ObjectiveC from 'ObjectiveC';
import * as AVFoundation from 'AVFoundation';
import * as Swift from 'Swift';
import * as CoreMedia from 'CoreMedia';

/**
 * A track in a movie that conforms to the QuickTime or ISO base media file format.
 */
export class AVMovieTrack extends AVFoundation.AVAssetTrack{
    /**
     * A range of presentation times for the track’s media.
     */
    mediaPresentationTimeRange: CoreMedia.CMTimeRange
    /**
     * A range of decode times for the track’s media.
     */
    mediaDecodeTimeRange: CoreMedia.CMTimeRange
    /**
     * A value that identifies the track as a member of a particular alternate group.
     */
    alternateGroupID: Swift.Int
    /**
     * The storage container for media data added to a track.
     */
    mediaDataStorage: AVFoundation.AVMediaDataStorage
}