import * as Swift from 'Swift';
import * as Intents from 'Intents';

export class INPersonRelationship{
    /**
     * @paramLabel _
     */
    constructor(param1: Swift.String);
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    static father: Intents.INPersonRelationship
    static mother: Intents.INPersonRelationship
    static parent: Intents.INPersonRelationship
    static brother: Intents.INPersonRelationship
    static sister: Intents.INPersonRelationship
    static child: Intents.INPersonRelationship
    static friend: Intents.INPersonRelationship
    static spouse: Intents.INPersonRelationship
    static partner: Intents.INPersonRelationship
    static assistant: Intents.INPersonRelationship
    static manager: Intents.INPersonRelationship
    static son: Intents.INPersonRelationship
    static daughter: Intents.INPersonRelationship
}