import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';
import * as Swift from 'Swift';

export class INDefaultCardTemplate extends ObjectiveC.NSObject{
    title: Swift.String
    subtitle: Swift.String
    image: Intents.INImage
    /**
     * @paramLabel title
     */
    constructor(title: Swift.String);
}