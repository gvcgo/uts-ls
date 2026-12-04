import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Intents from 'Intents';

export class INParameter extends ObjectiveC.NSObject{
    /**
     * @paramLabel for
     * @paramLabel keyPath
     */
    constructor(_for: Swift.AnyObject.Type, keyPath: Swift.String);
    parameterClass: Swift.AnyObject.Type
    parameterKeyPath: Swift.String
    /**
     * @paramLabel to
     */
    isEqual(to: Intents.INParameter): Swift.Bool;
    /**
     * @paramLabel _
     * @paramLabel forSubKeyPath
     */
    setIndex(param1: Swift.Int, forSubKeyPath: Swift.String): void;
    /**
     * @paramLabel forSubKeyPath
     */
    index(forSubKeyPath: Swift.String): Swift.Int;
    constructor();
    /**
     * @paramLabel keyPath
     */
    constructor<Root, Value>(keyPath: Swift.KeyPath<Root, Value>);
}