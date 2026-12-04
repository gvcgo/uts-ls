import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * A structure that defines options to control the writing of a movie header to a destination URL.
 */
export class AVMovieWritingOptions{
    /**
     * Creates a movie writing options structure.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * The new movie header overwrites any existing movie header.
     */
    static addMovieHeaderToDestination: AVFoundation.AVMovieWritingOptions
    /**
     * The movie header overwrites all existing data and creates a pure reference movie file.
     */
    static truncateDestinationToMovieHeaderOnly: AVFoundation.AVMovieWritingOptions
}