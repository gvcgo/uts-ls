import * as ObjectiveC from 'ObjectiveC';
import * as ShazamKit from 'ShazamKit';

/**
 * An object that represents the user’s Shazam library.
 */
export class SHMediaLibrary extends ObjectiveC.NSObject{
    /**
     * An instance of the user’s default Shazam library.
     */
    static default: ShazamKit.SHMediaLibrary
    /**
     * Adds an array of songs to the user’s Shazam library.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    add(param1: ShazamKit.SHMediaItem[], completionHandler: (param0: (Error))=> void): void;
    /**
     * Adds an array of songs to the user’s Shazam library.
     * @paramLabel _
     */
    add(param1: ShazamKit.SHMediaItem[]): void;
}