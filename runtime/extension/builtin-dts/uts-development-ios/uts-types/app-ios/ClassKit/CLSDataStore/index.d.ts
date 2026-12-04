import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as ClassKit from 'ClassKit';

/**
 * A container for all the ClassKit data in your app.
 */
export class CLSDataStore extends ObjectiveC.NSObject{
    /**
     * The shared data store object.
     */
    static shared: ClassKit.CLSDataStore
    /**
     * The app’s top-level context.
     */
    mainAppContext: ClassKit.CLSContext
    /**
     * The currently active context.
     */
    activeContext: ClassKit.CLSContext
    /**
     * The currently running activity within the currently active context.
     */
    runningActivity: ClassKit.CLSActivity
    /**
     * The data store delegate instance.
     */
    delegate: ClassKit.CLSDataStoreDelegate
    /**
     * Saves any changes you’ve made in the data store.
     * @paramLabel completion
     */
    save(completion: (param0: (Error))=> void): void;
    /**
     * Saves any changes you’ve made in the data store.
     */
    save(): void;
    /**
     * Marks all of the assigned and active activities for the given context path as complete.
     * @paramLabel matching
     */
    completeAllAssignedActivities(matching: Swift.String[]): void;
    /**
     * Fetches all the contexts matching a predicate.
     * @paramLabel matching
     * @paramLabel completion
     */
    contexts(matching: Foundation.NSPredicate, completion: (param0: [ClassKit.CLSContext[], Error])=> void): void;
    /**
     * Fetches all the contexts matching a predicate.
     * @paramLabel matching
     */
    contexts(matching: Foundation.NSPredicate): ClassKit.CLSContext[];
    /**
     * Fetches all the contexts matching a predicate.
     * @paramLabel matchingIdentifierPath
     * @paramLabel completion
     */
    contexts(matchingIdentifierPath: Swift.String[], completion: (param0: [ClassKit.CLSContext[], Error])=> void): void;
    /**
     * Fetches all the contexts matching a predicate.
     * @paramLabel matchingIdentifierPath
     */
    contexts(matchingIdentifierPath: Swift.String[]): ClassKit.CLSContext[];
    /**
     * Marks a context for removal.
     * @paramLabel _
     */
    remove(param1: ClassKit.CLSContext): void;
    /**
     * Fetches an activity for a given document so you can record progress on the associated task.
     * @paramLabel for
     * @paramLabel completion
     */
    fetchActivity(_for: Foundation.URL, completion: (param0: [ClassKit.CLSActivity, Error])=> void): void;
    /**
     * Fetches an activity for a given document so you can record progress on the associated task.
     * @paramLabel for
     */
    fetchActivity(_for: Foundation.URL): ClassKit.CLSActivity;
}