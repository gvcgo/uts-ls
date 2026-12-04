import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A representation of the state of your app at a moment in time.
 */
export class NSUserActivity extends ObjectiveC.NSObject{
    /**
     * Creates a user activity object using the first activity type declared in the app’s information property list file.
     * @paramLabel activityType
     */
    constructor(activityType: Swift.String);
    /**
     * Creates a user activity object using the first activity type declared in the app’s information property list file.
     */
    constructor();
    /**
     * The user activity object’s activity type.
     */
    activityType: Swift.String
    /**
     * An optional, user-visible title for this activity, such as a document name or web page title.
     */
    title: Swift.String
    /**
     * A dictionary containing app-specific state information needed to continue an activity on another device.
     */
    userInfo: 
    /**
     * Adds the contents of the specified dictionary to the user info dictionary.
     * @paramLabel from
     */
    addUserInfoEntries(from: ): void;
    /**
     * A set of keys that represent the minimal information about the activity that should be stored for later restoration.
     */
    requiredUserInfoKeys: Swift.Set<Swift.String>
    /**
     * A Boolean value that indicates whether the state of the activity needs to be updated.
     */
    needsSave: Swift.Bool
    /**
     * The URL of the webpage to load in a browser to continue the activity.
     */
    webpageURL: Foundation.URL
    /**
     * The URL of the webpage that linked to the webpage URL.
     */
    referrerURL: Foundation.URL
    /**
     * The date after which the activity is no longer eligible for Handoff or indexing.
     */
    expirationDate: Foundation.Date
    /**
     * A set of localized keywords that can help users find the activity in search results.
     */
    keywords: Swift.Set<Swift.String>
    /**
     * A Boolean value that determines whether the continuing app can request streams to be opened back to the originating app.
     */
    supportsContinuationStreams: Swift.Bool
    /**
     * The user activity object’s delegate.
     */
    delegate: Foundation.NSUserActivityDelegate
    /**
     * A string that identifies the user activity’s content.
     */
    targetContentIdentifier: Swift.String
    /**
     * Marks the activity as currently in use by the user.
     */
    becomeCurrent(): void;
    /**
     * Marks this activity object as inactive without invalidating it.
     */
    resignCurrent(): void;
    /**
     * Invalidates an activity and marks it as no longer eligible for continuation.
     */
    invalidate(): void;
    /**
     * Requests streams back to the originating app.
     * @paramLabel completionHandler
     */
    getContinuationStreams(completionHandler: (param0: [Foundation.InputStream, Foundation.OutputStream, Error])=> void): void;
    continuationStreams(): [Foundation.InputStream, Foundation.OutputStream];
    /**
     * A Boolean value that indicates whether the activity can be continued on another device using Handoff.
     */
    isEligibleForHandoff: Swift.Bool
    /**
     * A Boolean value that indicates whether the activity should be added to the on-device index.
     */
    isEligibleForSearch: Swift.Bool
    /**
     * A Boolean value that indicates whether the activity can be publicly accessed by all iOS users.
     */
    isEligibleForPublicIndexing: Swift.Bool
    /**
     * A Boolean value that determines whether Siri can suggest the user activity as a shortcut to the user.
     */
    isEligibleForPrediction: Swift.Bool
    /**
     * A value used to identify the user activity.
     */
    persistentIdentifier: Swift.String
    /**
     * Deletes user activities created by your app that have the specified persistent identifiers.
     * @paramLabel withPersistentIdentifiers
     * @paramLabel completionHandler
     */
    static deleteSavedUserActivities(withPersistentIdentifiers: Swift.String[], completionHandler: (param0: void)=> void): void;
    /**
     * Deletes user activities created by your app that have the specified persistent identifiers.
     * @paramLabel withPersistentIdentifiers
     */
    static deleteSavedUserActivities(withPersistentIdentifiers: Swift.String[]): void;
    /**
     * Deletes all user activities created by your app.
     * @paramLabel completionHandler
     */
    static deleteAllSavedUserActivities(completionHandler: (param0: void)=> void): void;
    /**
     * Deletes all user activities created by your app.
     */
    static deleteAllSavedUserActivities(): void;
}