import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';
import * as Swift from 'Swift';

export class INObjectSection<ObjectType> extends ObjectiveC.NSObject{
    title: Swift.String
    items: ObjectType[]
    /**
     * @paramLabel title
     * @paramLabel items
     */
    constructor<ObjectType>(title: Swift.String, items: ObjectType[]);
}