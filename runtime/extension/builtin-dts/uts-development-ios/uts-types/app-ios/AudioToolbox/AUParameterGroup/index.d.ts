import * as ObjectiveC from 'ObjectiveC';
import * as AudioToolbox from 'AudioToolbox';

/**
 * A parameter group object represents a group of related audio unit parameters.
 */
export class AUParameterGroup extends AudioToolbox.AUParameterNode{
    /**
     * The group’s child nodes.
     */
    children: AudioToolbox.AUParameterNode[]
    /**
     * Returns a flat array of all parameters in the group, including those in child groups.
     */
    allParameters: AudioToolbox.AUParameter[]
    constructor();
}