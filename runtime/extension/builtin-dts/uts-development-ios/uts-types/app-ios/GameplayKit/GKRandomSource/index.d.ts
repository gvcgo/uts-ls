import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as GameplayKit from 'GameplayKit';

/**
 * The superclass for all basic randomization classes in GameplayKit.
 */
export class GKRandomSource extends ObjectiveC.NSObject{
    /**
     * Initializes a new random source object.
     */
    constructor();
    /**
     * Initializes a new random source object.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Returns a shared instance that shares a system-wide random source.
     */
    static sharedRandom(): GameplayKit.GKRandomSource;
    /**
     * Returns an array whose contents are the same as those of the specified array, but in a random order determined by the random source.
     * @paramLabel in
     */
    arrayByShufflingObjects(_in: any[]): any[];
}