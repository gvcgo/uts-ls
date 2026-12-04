import * as GroupActivities from 'GroupActivities';
import * as Swift from 'Swift';

export interface GroupActivity<GroupActivity> extends Encodable, Decodable{
    /**
     * An app-defined string that uniquely identifies the activity.
     */
    /**
     * A description of the activity, and optional image to display to the user.
     */
    metadata: GroupActivities.GroupActivityMetadata
    /**
     * An app-defined string that uniquely identifies the activity.
     */
    /**
     * Returns the participant’s preferred option for how to start the activity.
     */
    prepareForActivation<GroupActivity>(): GroupActivities.GroupActivityActivationResult;
    /**
     * Begins the activity immediately and creates a session for the app when
 
a FaceTime call is active.
     */
    activate<GroupActivity>(): Swift.Bool;
    /**
     * Returns the sessions for this activity as an asynchronous sequence.
     */
}

export namespace GroupActivity{
    export var activityIdentifier: Swift.String
    export var activityIdentifier: Swift.String
    export function sessions<GroupActivity>(): GroupActivities.GroupSession;
}