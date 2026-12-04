import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Photos from 'Photos';

export class PHPhotoLibrary extends ObjectiveC.NSObject{
    static shared(): Photos.PHPhotoLibrary;
    /**
     * @paramLabel for
     */
    static authorizationStatus(_for: Photos.PHAccessLevel): Photos.PHAuthorizationStatus;
    /**
     * @paramLabel for
     * @paramLabel handler
     */
    static requestAuthorization(_for: Photos.PHAccessLevel, handler: (param0: (Photos.PHAuthorizationStatus))=> void): void;
    /**
     * @paramLabel for
     */
    static requestAuthorization(_for: Photos.PHAccessLevel): Photos.PHAuthorizationStatus;
    static authorizationStatus(): Photos.PHAuthorizationStatus;
    /**
     * @paramLabel _
     */
    static requestAuthorization(param1: (param0: (Photos.PHAuthorizationStatus))=> void): void;
    unavailabilityReason: Error
    /**
     * @paramLabel _
     */
    register(param1: Photos.PHPhotoLibraryAvailabilityObserver): void;
    /**
     * @paramLabel _
     */
    unregisterAvailabilityObserver(param1: Photos.PHPhotoLibraryAvailabilityObserver): void;
    /**
     * @paramLabel _
     * @paramLabel completionHandler
     */
    performChanges(param1: (param0: void)=> void, completionHandler: (param0: [Swift.Bool, Error])=> void): void;
    /**
     * @paramLabel _
     */
    performChanges(param1: (param0: void)=> void): void;
    /**
     * @paramLabel _
     */
    performChangesAndWait(param1: (param0: void)=> void): void;
    /**
     * @paramLabel _
     */
    register(param1: Photos.PHPhotoLibraryChangeObserver): void;
    /**
     * @paramLabel _
     */
    unregisterChangeObserver(param1: Photos.PHPhotoLibraryChangeObserver): void;
    /**
     * @paramLabel since
     */
    fetchPersistentChanges(since: Photos.PHPersistentChangeToken): Photos.PHPersistentChangeFetchResult;
    currentChangeToken: Photos.PHPersistentChangeToken
    constructor();
    /**
     * @paramLabel forLocalIdentifiers
     */
    cloudIdentifierMappings(forLocalIdentifiers: Swift.String[]): <Swift.String, Swift.Result>;
    /**
     * @paramLabel for
     */
    localIdentifierMappings(_for: Photos.PHCloudIdentifier[]): <Photos.PHCloudIdentifier, Swift.Result>;
}