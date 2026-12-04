import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

export namespace AVAssetTrack{
    /**
     * Constants that define track association types.
     */
    export class AssociationType{
        /**
         * Creates an association type with a string value.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * The track contains the same content as another track, but in a more widely supported format.
         */
        static audioFallback: AVFoundation.AVAssetTrack.AssociationType
        /**
         * The associated track contains chapter information for the base track.
         */
        static chapterList: AVFoundation.AVAssetTrack.AssociationType
        /**
         * An association between a subtitle track containing forced and nonforced subtitles and one with a subtitle track containing only forced subtitles.
         */
        static forcedSubtitlesOnly: AVFoundation.AVAssetTrack.AssociationType
        /**
         * An association between two tracks that specifies when a user selects the main track, the system should follow that selection by automatically selecting the associated track.
         */
        static selectionFollower: AVFoundation.AVAssetTrack.AssociationType
        /**
         * An association between a timecode track providing timing information for the main track.
         */
        static timecode: AVFoundation.AVAssetTrack.AssociationType
        /**
         * An association between a metadata track and the track that it describes or annotates.
         */
        static metadataReferent: AVFoundation.AVAssetTrack.AssociationType
    }
}