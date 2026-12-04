import * as Swift from 'Swift';
import * as Intents from 'Intents';

export class INShortcutAvailabilityOptions{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    static sleepMindfulness: Intents.INShortcutAvailabilityOptions
    static sleepJournaling: Intents.INShortcutAvailabilityOptions
    static sleepMusic: Intents.INShortcutAvailabilityOptions
    static sleepPodcasts: Intents.INShortcutAvailabilityOptions
    static sleepReading: Intents.INShortcutAvailabilityOptions
    static sleepWrapUpYourDay: Intents.INShortcutAvailabilityOptions
    static sleepYogaAndStretching: Intents.INShortcutAvailabilityOptions
}