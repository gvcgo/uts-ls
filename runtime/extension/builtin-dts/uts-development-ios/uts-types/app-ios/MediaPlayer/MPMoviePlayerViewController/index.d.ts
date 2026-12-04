import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as MediaPlayer from 'MediaPlayer';

/**
 * A simple view controller for displaying full-screen movies.
 */
export class MPMoviePlayerViewController extends UIKit.UIViewController{
    /**
     * Returns a movie player view controller initialized with the specified movie.
     * @paramLabel contentURL
     */
    constructor(contentURL: Foundation.URL);
    /**
     * The movie player controller object used to present the movie.
     */
    moviePlayer: MediaPlayer.MPMoviePlayerController
    /**
     * Returns a movie player view controller initialized with the specified movie.
     * @paramLabel nibName
     * @paramLabel bundle
     */
    constructor(nibName: Swift.String, bundle: Foundation.Bundle);
    /**
     * Returns a movie player view controller initialized with the specified movie.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Returns a movie player view controller initialized with the specified movie.
     */
    constructor();
}