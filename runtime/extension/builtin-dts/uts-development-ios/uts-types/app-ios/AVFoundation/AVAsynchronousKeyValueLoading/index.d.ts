import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * A protocol that defines the interface to load media data asynchronously.
 */
export interface AVAsynchronousKeyValueLoading<AVAsynchronousKeyValueLoading>{
    /**
     * Returns a status that indicates whether a property value is immediately available without blocking the calling thread.
     * @paramLabel forKey
     * @paramLabel error
     */
    statusOfValue<AVAsynchronousKeyValueLoading>(forKey: Swift.String, error: Swift.AutoreleasingUnsafeMutablePointer): AVFoundation.AVKeyValueStatus;
    /**
     * Tells the asset to load the values of all of the specified keys that aren’t already loaded.
     * @paramLabel forKeys
     * @paramLabel completionHandler
     */
    loadValuesAsynchronously<AVAsynchronousKeyValueLoading>(forKeys: Swift.String[], completionHandler: (param0: void)=> void): void;
    /**
     * @paramLabel forKeys
     */
    loadValues<AVAsynchronousKeyValueLoading>(forKeys: Swift.String[]): void;
    /**
     * @paramLabel of
     */
    status<AVAsynchronousKeyValueLoading, T>(of: AVFoundation.AVAsyncProperty<AVAsynchronousKeyValueLoading, T>): AVFoundation.AVAsyncProperty;
    /**
     * @paramLabel _
     */
    load<AVAsynchronousKeyValueLoading, T>(param1: AVFoundation.AVAsyncProperty<AVAsynchronousKeyValueLoading, T>): T;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    load<AVAsynchronousKeyValueLoading, A, B>(param1: AVFoundation.AVAsyncProperty<AVAsynchronousKeyValueLoading, A>, param2: AVFoundation.AVAsyncProperty<AVAsynchronousKeyValueLoading, B>): [A, B];
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    load<AVAsynchronousKeyValueLoading, A, B, C>(param1: AVFoundation.AVAsyncProperty<AVAsynchronousKeyValueLoading, A>, param2: AVFoundation.AVAsyncProperty<AVAsynchronousKeyValueLoading, B>, param3: AVFoundation.AVAsyncProperty<AVAsynchronousKeyValueLoading, C>): [A, B, C];
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    load<AVAsynchronousKeyValueLoading, A, B, C, D>(param1: AVFoundation.AVAsyncProperty<AVAsynchronousKeyValueLoading, A>, param2: AVFoundation.AVAsyncProperty<AVAsynchronousKeyValueLoading, B>, param3: AVFoundation.AVAsyncProperty<AVAsynchronousKeyValueLoading, C>, param4: AVFoundation.AVAsyncProperty<AVAsynchronousKeyValueLoading, D>): [A, B, C, D];
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    load<AVAsynchronousKeyValueLoading, A, B, C, D, E>(param1: AVFoundation.AVAsyncProperty<AVAsynchronousKeyValueLoading, A>, param2: AVFoundation.AVAsyncProperty<AVAsynchronousKeyValueLoading, B>, param3: AVFoundation.AVAsyncProperty<AVAsynchronousKeyValueLoading, C>, param4: AVFoundation.AVAsyncProperty<AVAsynchronousKeyValueLoading, D>, param5: AVFoundation.AVAsyncProperty<AVAsynchronousKeyValueLoading, E>): [A, B, C, D, E];
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    load<AVAsynchronousKeyValueLoading, A, B, C, D, E, F>(param1: AVFoundation.AVAsyncProperty<AVAsynchronousKeyValueLoading, A>, param2: AVFoundation.AVAsyncProperty<AVAsynchronousKeyValueLoading, B>, param3: AVFoundation.AVAsyncProperty<AVAsynchronousKeyValueLoading, C>, param4: AVFoundation.AVAsyncProperty<AVAsynchronousKeyValueLoading, D>, param5: AVFoundation.AVAsyncProperty<AVAsynchronousKeyValueLoading, E>, param6: AVFoundation.AVAsyncProperty<AVAsynchronousKeyValueLoading, F>): [A, B, C, D, E, F];
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    load<AVAsynchronousKeyValueLoading, A, B, C, D, E, F, G>(param1: AVFoundation.AVAsyncProperty<AVAsynchronousKeyValueLoading, A>, param2: AVFoundation.AVAsyncProperty<AVAsynchronousKeyValueLoading, B>, param3: AVFoundation.AVAsyncProperty<AVAsynchronousKeyValueLoading, C>, param4: AVFoundation.AVAsyncProperty<AVAsynchronousKeyValueLoading, D>, param5: AVFoundation.AVAsyncProperty<AVAsynchronousKeyValueLoading, E>, param6: AVFoundation.AVAsyncProperty<AVAsynchronousKeyValueLoading, F>, param7: AVFoundation.AVAsyncProperty<AVAsynchronousKeyValueLoading, G>): [A, B, C, D, E, F, G];
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    load<AVAsynchronousKeyValueLoading, A, B, C, D, E, F, G, H>(param1: AVFoundation.AVAsyncProperty<AVAsynchronousKeyValueLoading, A>, param2: AVFoundation.AVAsyncProperty<AVAsynchronousKeyValueLoading, B>, param3: AVFoundation.AVAsyncProperty<AVAsynchronousKeyValueLoading, C>, param4: AVFoundation.AVAsyncProperty<AVAsynchronousKeyValueLoading, D>, param5: AVFoundation.AVAsyncProperty<AVAsynchronousKeyValueLoading, E>, param6: AVFoundation.AVAsyncProperty<AVAsynchronousKeyValueLoading, F>, param7: AVFoundation.AVAsyncProperty<AVAsynchronousKeyValueLoading, G>, param8: AVFoundation.AVAsyncProperty<AVAsynchronousKeyValueLoading, H>): [A, B, C, D, E, F, G, H];
}