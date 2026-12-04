import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace NSNotification{
    /**
     * A structure that defines the name of a notification.
     */
    export class Name{
        /**
         * @paramLabel _
         */
        constructor(param1: Swift.String);
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * Posted after the system detects that the amount of available disk space is getting low. The notification is posted to the default notification center.
         */
        static NSBundleResourceRequestLowDiskSpace: Foundation.NSNotification.Name
        /**
         * A notification that is posted whenever the calendar day of the system changes, as determined by the system calendar, locale, and time zone.
         */
        static NSCalendarDayChanged: Foundation.NSNotification.Name
        /**
         * Posted when the first thread is detached from the current thread. The 
 class posts this notification at most once—the first time a thread is detached using 
 or the 
 method. Subsequent invocations of those methods do not post this notification. Observers of this notification have their notification method invoked in the main thread, not the new thread. The observer notification methods always execute before the new thread begins executing.
         */
        static NSWillBecomeMultiThreaded: Foundation.NSNotification.Name
        /**
         * Not implemented.
         */
        static NSDidBecomeSingleThreaded: Foundation.NSNotification.Name
        /**
         * An 
 object posts this notification when it receives the 
 message, before the thread exits. Observer methods invoked to receive this notification execute in the exiting thread, before it exits.
         */
        static NSThreadWillExit: Foundation.NSNotification.Name
        /**
         * Posted when the extension’s host app begins running in the foreground.
         */
        static NSExtensionHostWillEnterForeground: Foundation.NSNotification.Name
        /**
         * Posted when the extension’s host app begins running in the background.
         */
        static NSExtensionHostDidEnterBackground: Foundation.NSNotification.Name
        /**
         * Posted when the extension’s host app moves from the active to the inactive state.
         */
        static NSExtensionHostWillResignActive: Foundation.NSNotification.Name
        /**
         * Posted when the extension’s host app moves from the inactive to the active state.
         */
        static NSExtensionHostDidBecomeActive: Foundation.NSNotification.Name
        /**
         * Posted when the file handle reads all data in the file or, in a communications channel, until the other process signals the end of data.
         */
        static NSFileHandleReadToEndOfFileCompletion: Foundation.NSNotification.Name
        /**
         * Posted when a file handle object establishes a socket connection between two processes, creates a file handle object for one end of the connection, and makes this object available to observers.
         */
        static NSFileHandleConnectionAccepted: Foundation.NSNotification.Name
        /**
         * Posted when the file handle determines that data is currently available for reading in a file or at a communications channel.
         */
        static NSFileHandleDataAvailable: Foundation.NSNotification.Name
        /**
         * A notification posted when the acceptance policy of the cookie storage has changed.
         */
        static NSHTTPCookieManagerAcceptPolicyChanged: Foundation.NSNotification.Name
        /**
         * A notification posted when the cookies stored in the cookie storage have changed.
         */
        static NSHTTPCookieManagerCookiesChanged: Foundation.NSNotification.Name
        /**
         * Posted when the receiver begins with the initial result-gathering phase of the query.
         */
        static NSMetadataQueryDidStartGathering: Foundation.NSNotification.Name
        /**
         * Posted as the receiver is collecting results during the initial result-gathering phase of the query.
         */
        static NSMetadataQueryGatheringProgress: Foundation.NSNotification.Name
        /**
         * Posted when the receiver has finished with the initial result-gathering phase of the query.
         */
        static NSMetadataQueryDidFinishGathering: Foundation.NSNotification.Name
        /**
         * Posted when the receiver’s results have changed during the live-update phase of the query.
         */
        static NSMetadataQueryDidUpdate: Foundation.NSNotification.Name
        /**
         * Posts when the power state of a device changes.
         */
        static NSProcessInfoPowerStateDidChange: Foundation.NSNotification.Name
        /**
         * A notification posted whenever the system clock is changed. 
         */
        static NSSystemClockDidChange: Foundation.NSNotification.Name
        /**
         * A notification posted when the time zone changes.
         */
        static NSSystemTimeZoneDidChange: Foundation.NSNotification.Name
        /**
         * A notification posted when the set of stored credentials changes.
         */
        static NSURLCredentialStorageChanged: Foundation.NSNotification.Name
        /**
         * Sent after the iCloud (“ubiquity”) identity has changed.
         */
        static NSUbiquityIdentityDidChange: Foundation.NSNotification.Name
        /**
         * Posted whenever an 
 object opens or closes an undo group (except when it opens a top-level group) and when checking the redo stack in 
. 
         */
        static NSUndoManagerCheckpoint: Foundation.NSNotification.Name
        /**
         * Posted just before an 
 object performs an undo operation.
         */
        static NSUndoManagerWillUndoChange: Foundation.NSNotification.Name
        /**
         * Posted just before an 
 object performs a redo operation (
).
         */
        static NSUndoManagerWillRedoChange: Foundation.NSNotification.Name
        /**
         * Posted just after an 
 object performs an undo operation.
         */
        static NSUndoManagerDidUndoChange: Foundation.NSNotification.Name
        /**
         * Posted just after an 
 object performs a redo operation (
).
         */
        static NSUndoManagerDidRedoChange: Foundation.NSNotification.Name
        /**
         * Posted whenever an 
 object opens an undo group, which occurs in the implementation of the 
 method. 
         */
        static NSUndoManagerDidOpenUndoGroup: Foundation.NSNotification.Name
        /**
         * Posted before an 
 object closes an undo group, which occurs in the implementation of the 
 method.
         */
        static NSUndoManagerWillCloseUndoGroup: Foundation.NSNotification.Name
        /**
         * Posted after an 
 object closes an undo group, which occurs in the implementation of the 
 method.
         */
        static NSUndoManagerDidCloseUndoGroup: Foundation.NSNotification.Name
    }
}