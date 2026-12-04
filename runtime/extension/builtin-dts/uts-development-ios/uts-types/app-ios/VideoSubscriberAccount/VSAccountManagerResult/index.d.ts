import * as ObjectiveC from 'ObjectiveC';

/**
 * An object that represents a request made for subscriber account information. 
 */
export class VSAccountManagerResult extends ObjectiveC.NSObject{
    /**
     * Cancels an in-progress request for subscriber account information.
     */
    cancel(): void;
}