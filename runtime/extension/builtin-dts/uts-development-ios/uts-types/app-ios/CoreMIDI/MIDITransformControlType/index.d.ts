/**
 * A set of values that indicate how to interpret control numbers.
 */
export enum MIDITransformControlType{
    controlType_7Bit,
    controlType_14Bit,
    controlType_7BitRPN,
    controlType_14BitRPN,
    controlType_7BitNRPN,
    controlType_14BitNRPN,
}