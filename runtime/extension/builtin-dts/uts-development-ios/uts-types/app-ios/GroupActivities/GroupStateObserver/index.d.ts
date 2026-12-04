import * as GroupActivities from 'GroupActivities';
import * as Combine from 'Combine';
import * as Swift from 'Swift';

/**
 * An object that contains information about the system’s ability to start SharePlay experiences.
 */
export class GroupStateObserver{
    /**
     * A Boolean value that indicates whether the system can start a group session.
     */
    isEligibleForGroupSession: Swift.Bool
    $isEligibleForGroupSession: Combine.Published
    /**
     * Creates a new group state observer object for determining the availability of group sessions.
     */
    constructor();
}