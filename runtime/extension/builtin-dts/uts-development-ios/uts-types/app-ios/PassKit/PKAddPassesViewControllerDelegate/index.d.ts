import * as PassKit from 'PassKit';

/**
 * Methods that an add-passes view controller’s delegate implements.
 */
export interface PKAddPassesViewControllerDelegate<PKAddPassesViewControllerDelegate> extends NSObjectProtocol{
    /**
     * Sent to the delegate after the add-passes view controller has finished.
     * @paramLabel _
     */
    addPassesViewControllerDidFinish<PKAddPassesViewControllerDelegate>(param1: PassKit.PKAddPassesViewController): void;
}