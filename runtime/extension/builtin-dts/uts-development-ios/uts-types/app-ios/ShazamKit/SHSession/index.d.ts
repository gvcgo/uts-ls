export * from "./Results"
export * from "./Result"

import * as ObjectiveC from 'ObjectiveC';
import * as AVFAudio from 'AVFAudio';
import * as ShazamKit from 'ShazamKit';

/**
 * An object that manages matching a specific audio recording when a segment of that recording is part of captured sound.
 */
export class SHSession extends ObjectiveC.NSObject{
    /**
     * The catalog object containing the reference signatures and their associated metadata that the session uses to perform matches.
     */
    catalog: ShazamKit.SHCatalog
    /**
     * The object that the session calls with the result of a match request.
     */
    delegate: ShazamKit.SHSessionDelegate
    /**
     * Creates a new session for matching audio in a custom catalog.
     */
    constructor();
    /**
     * Creates a new session for matching audio in a custom catalog.
     * @paramLabel catalog
     */
    constructor(catalog: ShazamKit.SHCatalog);
    /**
     * Converts the audio in the buffer to a signature, and searches the reference signatures in the session catalog.
     * @paramLabel _
     * @paramLabel at
     */
    matchStreamingBuffer(param1: AVFAudio.AVAudioPCMBuffer, at: AVFAudio.AVAudioTime): void;
    /**
     * Searches for the query signature in the reference signatures that the session catalog contains.
     * @paramLabel _
     */
    match(param1: ShazamKit.SHSignature): void;
    /**
     * The results as an asynchronous sequence of matches.
     */
    results: ShazamKit.SHSession.Results
    /**
     * Performs an asynchronous match with a signature you specify.
     * @paramLabel from
     */
    result(from: ShazamKit.SHSignature): ShazamKit.SHSession.Result;
}