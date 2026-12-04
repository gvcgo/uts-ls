import * as Foundation from 'Foundation';
import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

/**
 * The 
 class defines a container for an audio unit’s input or output busses.
 */
export class AUAudioUnitBusArray extends ObjectiveC.NSObject{
    /**
     * Initializes a bus array by making a copy of the supplied busses.
     * @paramLabel audioUnit
     * @paramLabel busType
     * @paramLabel busses
     */
    constructor(audioUnit: AudioToolbox.AUAudioUnit, busType: AudioToolbox.AUAudioUnitBusType, busses: AudioToolbox.AUAudioUnitBus[]);
    /**
     * Initializes a bus array by making a copy of the supplied busses.
     * @paramLabel audioUnit
     * @paramLabel busType
     */
    constructor(audioUnit: AudioToolbox.AUAudioUnit, busType: AudioToolbox.AUAudioUnitBusType);
    /**
     * The number of busses in the array.
     */
    count: Swift.Int
    /**
     * Determines whether the array can have a variable number of busses.
     */
    isCountChangeable: Swift.Bool
    /**
     * Changes the number of busses in the array.
     * @paramLabel _
     */
    setBusCount(param1: Swift.Int): void;
    /**
     * Adds a KVO observer for a given property on all busses in the array.
     * @paramLabel toAllBusses
     * @paramLabel forKeyPath
     * @paramLabel options
     * @paramLabel context
     */
    addObserver(toAllBusses: ObjectiveC.NSObject, forKeyPath: Swift.String, options: Foundation.NSKeyValueObservingOptions, context: Swift.UnsafeMutableRawPointer): void;
    /**
     * Removes a KVO observer for a given property on all busses in the array.
     * @paramLabel fromAllBusses
     * @paramLabel forKeyPath
     * @paramLabel context
     */
    removeObserver(fromAllBusses: ObjectiveC.NSObject, forKeyPath: Swift.String, context: Swift.UnsafeMutableRawPointer): void;
    /**
     * The audio unit that owns the bus array.
     */
    ownerAudioUnit: AudioToolbox.AUAudioUnit
    /**
     * Determines whether the bus array is for input or output.
     */
    busType: AudioToolbox.AUAudioUnitBusType
    /**
     * Replaces the current bus array with a copy of the supplied bus array.
     * @paramLabel _
     */
    replaceBusses(param1: AudioToolbox.AUAudioUnitBus[]): void;
}