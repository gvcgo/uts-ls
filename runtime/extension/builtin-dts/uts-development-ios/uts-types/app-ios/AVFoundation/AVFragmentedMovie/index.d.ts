import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as AVFoundation from 'AVFoundation';

/**
 * An object that represents a fragmented movie file.
 */
export class AVFragmentedMovie extends AVFoundation.AVMovie{
    /**
     * The tracks that a movie contains.
     */
    tracks: AVFoundation.AVFragmentedMovieTrack[]
    /**
     * @paramLabel url
     * @paramLabel options
     */
    constructor(url: Foundation.URL, options: );
    /**
     * @paramLabel data
     * @paramLabel options
     */
    constructor(data: Foundation.Data, options: );
    /**
     * @paramLabel url
     */
    constructor(url: Foundation.URL);
    constructor();
    /**
     * Retrieves a track in the movie that contains the specified identifier.
     * @paramLabel withTrackID
     */
    track(withTrackID: Swift.Int32): AVFoundation.AVFragmentedMovieTrack;
    /**
     * Loads a track that contains the specified identifier.
     * @paramLabel withTrackID
     * @paramLabel completionHandler
     */
    loadTrack(withTrackID: Swift.Int32, completionHandler: (param0: [AVFoundation.AVFragmentedMovieTrack, Error])=> void): void;
    /**
     * Loads a track that contains the specified identifier.
     * @paramLabel withTrackID
     */
    loadTrack(withTrackID: Swift.Int32): AVFoundation.AVFragmentedMovieTrack;
    /**
     * Retrieves tracks in the movie that present media of the specified characteristic.
     * @paramLabel withMediaType
     */
    tracks(withMediaType: AVFoundation.AVMediaType): AVFoundation.AVFragmentedMovieTrack[];
    /**
     * Loads tracks that contain media of a specified characteristic.
     * @paramLabel withMediaType
     * @paramLabel completionHandler
     */
    loadTracks(withMediaType: AVFoundation.AVMediaType, completionHandler: (param0: [AVFoundation.AVFragmentedMovieTrack[], Error])=> void): void;
    /**
     * Loads tracks that contain media of a specified characteristic.
     * @paramLabel withMediaType
     */
    loadTracks(withMediaType: AVFoundation.AVMediaType): AVFoundation.AVFragmentedMovieTrack[];
    /**
     * Retrieves tracks in the movie that present media of the specified characteristic.
     * @paramLabel withMediaCharacteristic
     */
    tracks(withMediaCharacteristic: AVFoundation.AVMediaCharacteristic): AVFoundation.AVFragmentedMovieTrack[];
    /**
     * Loads tracks that contain media of a specified characteristic.
     * @paramLabel withMediaCharacteristic
     * @paramLabel completionHandler
     */
    loadTracks(withMediaCharacteristic: AVFoundation.AVMediaCharacteristic, completionHandler: (param0: [AVFoundation.AVFragmentedMovieTrack[], Error])=> void): void;
    /**
     * Loads tracks that contain media of a specified characteristic.
     * @paramLabel withMediaCharacteristic
     */
    loadTracks(withMediaCharacteristic: AVFoundation.AVMediaCharacteristic): AVFoundation.AVFragmentedMovieTrack[];
}