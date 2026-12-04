import * as Swift from 'Swift';
import * as MediaPlayer from 'MediaPlayer';

/**
 * The properties for defining the type for a media item.
 */
export class MPMediaType{
    /**
     * Creates a new instance with the specified raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * The media item contains music.
     */
    static music: MediaPlayer.MPMediaType
    /**
     * The media item contains a podcast.
     */
    static podcast: MediaPlayer.MPMediaType
    /**
     * The media item contains an audio book.
     */
    static audioBook: MediaPlayer.MPMediaType
    /**
     * The media item contains an iTunes U audio lesson.
     */
    static audioITunesU: MediaPlayer.MPMediaType
    /**
     * The media item contains an unspecified type of audio content.
     */
    static anyAudio: MediaPlayer.MPMediaType
    /**
     * The media item contains a movie.
     */
    static movie: MediaPlayer.MPMediaType
    /**
     * The media item contains a TV show.
     */
    static tvShow: MediaPlayer.MPMediaType
    /**
     * The media item contains a video podcast.
     */
    static videoPodcast: MediaPlayer.MPMediaType
    /**
     * The media item contains a music video.
     */
    static musicVideo: MediaPlayer.MPMediaType
    /**
     * The media item contains an iTunes U video.
     */
    static videoITunesU: MediaPlayer.MPMediaType
    /**
     * The media item contains a home video.
     */
    static homeVideo: MediaPlayer.MPMediaType
    /**
     * The media item contains an unspecified type of video content.
     */
    static anyVideo: MediaPlayer.MPMediaType
    /**
     * The media item contains an unspecified type of media content.
     */
    static any: MediaPlayer.MPMediaType
}