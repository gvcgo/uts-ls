import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as AudioToolbox from 'AudioToolbox';
import * as Swift from 'Swift';

/**
 * An 
 object represents a single audio unit parameter.
 */
export class AUParameter extends AudioToolbox.AUParameterNode{
    /**
     * The parameter’s minimum value.
     */
    minValue: Swift.Float
    /**
     * The parameter’s maximum value.
     */
    maxValue: Swift.Float
    /**
     * The parameter’s unit of measurement.
     */
    unit: AudioToolbox.AudioUnitParameterUnit
    /**
     * The parameter’s localized unit name.
     */
    unitName: Swift.String
    /**
     * The parameter’s characteristic details.
     */
    flags: AudioToolbox.AudioUnitParameterOptions
    /**
     * The parameter’s address.
     */
    address: Swift.UInt64
    /**
     * The parameter’s localized value strings.
     */
    valueStrings: Swift.String[]
    /**
     * Any other parameter’s whose values may change as a side effect of this parameter’s value changing.
     */
    dependentParameters: Foundation.NSNumber[]
    /**
     * The parameter’s current value.
     */
    value: Swift.Float
    /**
     * Sets the parameter’s value, preserving the host time of the gesture that initiated the change.
     * @paramLabel _
     * @paramLabel originator
     */
    setValue(param1: Swift.Float, originator: Swift.UnsafeMutableRawPointer): void;
    /**
     * Sets the parameter’s value, preserving the host time of the gesture that initiated the change.
     * @paramLabel _
     * @paramLabel originator
     * @paramLabel atHostTime
     */
    setValue(param1: Swift.Float, originator: Swift.UnsafeMutableRawPointer, atHostTime: Swift.UInt64): void;
    /**
     * Sets the parameter’s value, preserving the host time of the gesture that initiated the change.
     * @paramLabel _
     * @paramLabel originator
     * @paramLabel atHostTime
     * @paramLabel eventType
     */
    setValue(param1: Swift.Float, originator: Swift.UnsafeMutableRawPointer, atHostTime: Swift.UInt64, eventType: AudioToolbox.AUParameterAutomationEventType): void;
    /**
     * Gets the string representation of a parameter value.
     * @paramLabel fromValue
     */
    string(fromValue: Swift.UnsafePointer<Swift.Float>): Swift.String;
    /**
     * Converts a string into a parameter value.
     * @paramLabel from
     */
    value(from: Swift.String): Swift.Float;
    constructor();
}