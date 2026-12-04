import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as HomeKit from 'HomeKit';

/**
 * A trigger to activate an action set based on a set of events and optional conditions.
 */
export class HMEventTrigger extends HomeKit.HMTrigger{
    /**
     * Creates a new event trigger with the specified name, events, end events, recurrences, and predicate. 
     * @paramLabel name
     * @paramLabel events
     * @paramLabel predicate
     */
    constructor(name: Swift.String, events: HomeKit.HMEvent[], predicate: Foundation.NSPredicate);
    /**
     * Creates a new event trigger with the specified name, events, end events, recurrences, and predicate. 
     * @paramLabel name
     * @paramLabel events
     * @paramLabel end
     * @paramLabel recurrences
     * @paramLabel predicate
     */
    constructor(name: Swift.String, events: HomeKit.HMEvent[], end: HomeKit.HMEvent[], recurrences: Foundation.DateComponents[], predicate: Foundation.NSPredicate);
    /**
     * The events that activate the trigger.
     */
    events: HomeKit.HMEvent[]
    /**
     * The events associated with the end of scene represented by this trigger.
     */
    endEvents: HomeKit.HMEvent[]
    /**
     * The predicate to evaluate before executing the scene associated with the event trigger.
     */
    predicate: Foundation.NSPredicate
    /**
     * Specifies the days on which the trigger can execute.
     */
    recurrences: Foundation.DateComponents[]
    /**
     * A Boolean that can execute the trigger many times.
     */
    executeOnce: Swift.Bool
    /**
     * The current activation state of the trigger.
     */
    triggerActivationState: HomeKit.HMEventTriggerActivationState
    /**
     * Adds a new event to the event trigger.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    addEvent(param1: HomeKit.HMEvent, completionHandler: (param0: (Error))=> void): void;
    /**
     * Removes the specified event from the event trigger.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    removeEvent(param1: HomeKit.HMEvent, completionHandler: (param0: (Error))=> void): void;
    /**
     * Updates the set of trigger events.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    updateEvents(param1: HomeKit.HMEvent[], completionHandler: (param0: (Error))=> void): void;
    /**
     * Updates the set of trigger events.
     * @paramLabel _
     */
    updateEvents(param1: HomeKit.HMEvent[]): void;
    /**
     * Updates the set of end events associated with the event trigger.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    updateEndEvents(param1: HomeKit.HMEvent[], completionHandler: (param0: (Error))=> void): void;
    /**
     * Updates the set of end events associated with the event trigger.
     * @paramLabel _
     */
    updateEndEvents(param1: HomeKit.HMEvent[]): void;
    /**
     * Replaces the predicate used to evaluate execution of the scene associated with the event trigger.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    updatePredicate(param1: Foundation.NSPredicate, completionHandler: (param0: (Error))=> void): void;
    /**
     * Replaces the predicate used to evaluate execution of the scene associated with the event trigger.
     * @paramLabel _
     */
    updatePredicate(param1: Foundation.NSPredicate): void;
    /**
     * Updates the days of the week the trigger can repeat.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    updateRecurrences(param1: Foundation.DateComponents[], completionHandler: (param0: (Error))=> void): void;
    /**
     * Updates the days of the week the trigger can repeat.
     * @paramLabel _
     */
    updateRecurrences(param1: Foundation.DateComponents[]): void;
    /**
     * Updates the repetition status of the event trigger.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    updateExecuteOnce(param1: Swift.Bool, completionHandler: (param0: (Error))=> void): void;
    /**
     * Updates the repetition status of the event trigger.
     * @paramLabel _
     */
    updateExecuteOnce(param1: Swift.Bool): void;
    /**
     * Creates a predicate that evaluates whether the event occurred before a significant event.
     * @paramLabel occurringBefore
     * @paramLabel applyingOffset
     */
    static predicateForEvaluatingTrigger(occurringBefore: Swift.String, applyingOffset: Foundation.DateComponents): Foundation.NSPredicate;
    /**
     * Creates a predicate that evaluates whether the event occurred after a significant event.
     * @paramLabel beforeSignificantEvent
     */
    static predicateForEvaluatingTriggerOccurring(beforeSignificantEvent: HomeKit.HMSignificantTimeEvent): Foundation.NSPredicate;
    /**
     * Creates a predicate that evaluates whether the event occurred before a significant event.
     * @paramLabel occurringAfter
     * @paramLabel applyingOffset
     */
    static predicateForEvaluatingTrigger(occurringAfter: Swift.String, applyingOffset: Foundation.DateComponents): Foundation.NSPredicate;
    /**
     * Creates a predicate that evaluates whether the event occurred after a significant event.
     * @paramLabel afterSignificantEvent
     */
    static predicateForEvaluatingTriggerOccurring(afterSignificantEvent: HomeKit.HMSignificantTimeEvent): Foundation.NSPredicate;
    /**
     * Creates a predicate that evaluates whether the event occurred between two significant events.
     * @paramLabel forEvaluatingTriggerOccurringBetweenSignificantEvent
     * @paramLabel secondSignificantEvent
     */
    static predicate(forEvaluatingTriggerOccurringBetweenSignificantEvent: HomeKit.HMSignificantTimeEvent, secondSignificantEvent: HomeKit.HMSignificantTimeEvent): Foundation.NSPredicate;
    /**
     * Creates a predicate that evaluates whether the event occurred before a significant event.
     * @paramLabel occurringBefore
     */
    static predicateForEvaluatingTrigger(occurringBefore: Foundation.DateComponents): Foundation.NSPredicate;
    /**
     * Creates a predicate that evaluates whether the event occurred before a significant event.
     * @paramLabel occurringOn
     */
    static predicateForEvaluatingTrigger(occurringOn: Foundation.DateComponents): Foundation.NSPredicate;
    /**
     * Creates a predicate that evaluates whether the event occurred before a significant event.
     * @paramLabel occurringAfter
     */
    static predicateForEvaluatingTrigger(occurringAfter: Foundation.DateComponents): Foundation.NSPredicate;
    /**
     * Creates a predicate that evaluates whether the event occurred between the specified times.
     * @paramLabel with
     * @paramLabel secondDateWith
     */
    static predicateForEvaluatingTriggerOccurringBetweenDate(_with: Foundation.DateComponents, secondDateWith: Foundation.DateComponents): Foundation.NSPredicate;
    /**
     * Creates a predicate that evaluates whether the event occurred before a significant event.
     * @paramLabel _
     * @paramLabel relatedBy
     * @paramLabel toValue
     */
    static predicateForEvaluatingTrigger(param1: HomeKit.HMCharacteristic, relatedBy: Foundation.NSComparisonPredicate.Operator, toValue: any): Foundation.NSPredicate;
    /**
     * Creates a predicate that evaluates whether the event occurred before a significant event.
     * @paramLabel withPresence
     */
    static predicateForEvaluatingTrigger(withPresence: HomeKit.HMPresenceEvent): Foundation.NSPredicate;
}