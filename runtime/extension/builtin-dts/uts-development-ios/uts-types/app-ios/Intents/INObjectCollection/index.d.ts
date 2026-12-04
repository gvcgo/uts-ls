import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Intents from 'Intents';

export class INObjectCollection<ObjectType> extends ObjectiveC.NSObject{
    sections: Intents.INObjectSection<ObjectType>[]
    allItems: ObjectType[]
    usesIndexedCollation: Swift.Bool
    /**
     * @paramLabel sections
     */
    constructor<ObjectType>(sections: Intents.INObjectSection<ObjectType>[]);
    /**
     * @paramLabel items
     */
    constructor<ObjectType>(items: ObjectType[]);
}