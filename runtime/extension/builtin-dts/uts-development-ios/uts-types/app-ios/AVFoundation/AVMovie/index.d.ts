import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as AVFoundation from 'AVFoundation';

/**
 * An object that represents an audiovisual container that conforms to the QuickTime movie file format or a related format like MPEG-4.
 */
export class AVMovie extends AVFoundation.AVAsset{
    /**
     * Returns the file types that a movie supports.
     */
    static movieTypes(): AVFoundation.AVFileType[];
    /**
     * Creates a movie object from a movie file’s data.
     * @paramLabel url
     * @paramLabel options
     */
    constructor(url: Foundation.URL, options: );
    /**
     * Creates a movie object from a movie file’s data.
     * @paramLabel data
     * @paramLabel options
     */
    constructor(data: Foundation.Data, options: );
    /**
     * A URL to a QuickTime or ISO base media file.
     */
    url: Foundation.URL
    /**
     * A data object that contains the movie file’s data.
     */
    data: Foundation.Data
    /**
     * The default storage container for media data added to a movie.
     */
    defaultMediaDataStorage: AVFoundation.AVMediaDataStorage
    /**
     * The tracks that a movie contains.
     */
    tracks: AVFoundation.AVMovieTrack[]
    /**
     * A Boolean value that indicates whether fragments can extend the movie file.
     */
    canContainMovieFragments: Swift.Bool
    /**
     * A Boolean value that indicates whether at least one movie fragment extends the movie file.
     */
    containsMovieFragments: Swift.Bool
    /**
     * Creates a movie object from a movie file’s data.
     * @paramLabel url
     */
    constructor(url: Foundation.URL);
    /**
     * Creates a movie object from a movie file’s data.
     */
    constructor();
    /**
     * Creates a header for a movie for the specified file type.
     * @paramLabel fileType
     */
    makeMovieHeader(fileType: AVFoundation.AVFileType): Foundation.Data;
    /**
     * Writes the movie header to the specified URL.
     * @paramLabel to
     * @paramLabel fileType
     * @paramLabel options
     */
    writeHeader(to: Foundation.URL, fileType: AVFoundation.AVFileType, options: AVFoundation.AVMovieWritingOptions): void;
    /**
     * @paramLabel compatibleWithFileType
     */
    is(compatibleWithFileType: AVFoundation.AVFileType): Swift.Bool;
    /**
     * Retrieves a track in the movie that contains the specified identifier.
     * @paramLabel withTrackID
     */
    track(withTrackID: Swift.Int32): AVFoundation.AVMovieTrack;
    /**
     * Loads a track that contains the specified identifier.
     * @paramLabel withTrackID
     * @paramLabel completionHandler
     */
    loadTrack(withTrackID: Swift.Int32, completionHandler: (param0: [AVFoundation.AVMovieTrack, Error])=> void): void;
    /**
     * Loads a track that contains the specified identifier.
     * @paramLabel withTrackID
     */
    loadTrack(withTrackID: Swift.Int32): AVFoundation.AVMovieTrack;
    /**
     * Retrieves tracks in the movie that present media of the specified characteristic.
     * @paramLabel withMediaType
     */
    tracks(withMediaType: AVFoundation.AVMediaType): AVFoundation.AVMovieTrack[];
    /**
     * Loads tracks that contain media of a specified characteristic.
     * @paramLabel withMediaType
     * @paramLabel completionHandler
     */
    loadTracks(withMediaType: AVFoundation.AVMediaType, completionHandler: (param0: [AVFoundation.AVMovieTrack[], Error])=> void): void;
    /**
     * Loads tracks that contain media of a specified characteristic.
     * @paramLabel withMediaType
     */
    loadTracks(withMediaType: AVFoundation.AVMediaType): AVFoundation.AVMovieTrack[];
    /**
     * Retrieves tracks in the movie that present media of the specified characteristic.
     * @paramLabel withMediaCharacteristic
     */
    tracks(withMediaCharacteristic: AVFoundation.AVMediaCharacteristic): AVFoundation.AVMovieTrack[];
    /**
     * Loads tracks that contain media of a specified characteristic.
     * @paramLabel withMediaCharacteristic
     * @paramLabel completionHandler
     */
    loadTracks(withMediaCharacteristic: AVFoundation.AVMediaCharacteristic, completionHandler: (param0: [AVFoundation.AVMovieTrack[], Error])=> void): void;
    /**
     * Loads tracks that contain media of a specified characteristic.
     * @paramLabel withMediaCharacteristic
     */
    loadTracks(withMediaCharacteristic: AVFoundation.AVMediaCharacteristic): AVFoundation.AVMovieTrack[];
}