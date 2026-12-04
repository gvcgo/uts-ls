import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Intents from 'Intents';

export class INCallGroup extends ObjectiveC.NSObject{
    /**
     * @paramLabel groupName
     * @paramLabel groupId
     */
    constructor(groupName: Swift.String, groupId: Swift.String);
    groupName: Swift.String
    groupId: Swift.String
}