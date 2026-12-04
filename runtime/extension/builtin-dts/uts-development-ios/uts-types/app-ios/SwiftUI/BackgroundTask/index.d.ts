import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

/**
 * The kinds of background tasks that your app or extension can handle.
 */
export class BackgroundTask<Request, Response>{
    /**
     * A task that responds to background URL sessions.
     */
    static urlSession: SwiftUI.BackgroundTask<Swift.String, void>
    /**
     * A task that responds to background URL sessions matching the given
 
predicate.
     * @paramLabel _
     */
    static urlSession<Request, Response>(param1: Swift.String): SwiftUI.BackgroundTask<void, void>;
    /**
     * A task that responds to background URL sessions matching the given
 
predicate.
     * @paramLabel matching
     */
    static urlSession<Request, Response>(matching: (param0: (Swift.String))=> Swift.Bool): SwiftUI.BackgroundTask<Swift.String, void>;
    /**
     * A task that updates your app’s state in the background for a
 
matching identifier.
     * @paramLabel _
     */
    static appRefresh<Request, Response>(param1: Swift.String): SwiftUI.BackgroundTask<void, void>;
}