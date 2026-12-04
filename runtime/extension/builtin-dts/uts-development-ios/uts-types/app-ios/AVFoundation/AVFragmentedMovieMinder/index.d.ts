import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * An object that checks whether a fragmented movie appends additional movie fragments.
 */
export class AVFragmentedMovieMinder extends AVFoundation.AVFragmentedAssetMinder{
    /**
     * Creates a movie minder and adds a movie with a minding interval.
     * @paramLabel movie
     * @paramLabel mindingInterval
     */
    constructor(movie: AVFoundation.AVFragmentedMovie, mindingInterval: Swift.Double);
    /**
     * The amount of time between checks for additional movie fragments.
     */
    mindingInterval: Swift.Double
    /**
     * An array containing the fragmented movie objects being minded.
     */
    movies: AVFoundation.AVFragmentedMovie[]
    /**
     * Adds a fragmented movie to the array of movies being minded.
     * @paramLabel _
     */
    add(param1: AVFoundation.AVFragmentedMovie): void;
    /**
     * Removes a fragmented movie from the array of movies being minded.
     * @paramLabel _
     */
    remove(param1: AVFoundation.AVFragmentedMovie): void;
    /**
     * Creates a movie minder and adds a movie with a minding interval.
     * @paramLabel asset
     * @paramLabel mindingInterval
     */
    constructor(asset: AVFoundation.AVAsset, mindingInterval: Swift.Double);
    /**
     * Creates a movie minder and adds a movie with a minding interval.
     */
    constructor();
}