import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

/**
 * An 
 object is a top-level group node, representing all of an audio unit’s parameters. An audio unit’s parameters are organized into a tree containing groups and parameters (groups may be nested).
 */
export class AUParameterTree extends AudioToolbox.AUParameterGroup{
    /**
     * Searches the tree for a specific version 2 audio unit parameter.
     * @paramLabel withAddress
     */
    parameter(withAddress: Swift.UInt64): AudioToolbox.AUParameter;
    /**
     * Searches the tree for a specific version 2 audio unit parameter.
     * @paramLabel withID
     * @paramLabel scope
     * @paramLabel element
     */
    parameter(withID: Swift.UInt32, scope: Swift.UInt32, element: Swift.UInt32): AudioToolbox.AUParameter;
    constructor();
    /**
     * Creates a single parameter object.
     * @paramLabel withIdentifier
     * @paramLabel name
     * @paramLabel address
     * @paramLabel min
     * @paramLabel max
     * @paramLabel unit
     * @paramLabel unitName
     * @paramLabel flags
     * @paramLabel valueStrings
     * @paramLabel dependentParameters
     */
    static createParameter(withIdentifier: Swift.String, name: Swift.String, address: Swift.UInt64, min: Swift.Float, max: Swift.Float, unit: AudioToolbox.AudioUnitParameterUnit, unitName: Swift.String, flags: AudioToolbox.AudioUnitParameterOptions, valueStrings: Swift.String[], dependentParameters: Foundation.NSNumber[]): AudioToolbox.AUParameter;
    /**
     * Initializes a group as a copied instance of a template group.
     * @paramLabel withIdentifier
     * @paramLabel name
     * @paramLabel children
     */
    static createGroup(withIdentifier: Swift.String, name: Swift.String, children: AudioToolbox.AUParameterNode[]): AudioToolbox.AUParameterGroup;
    /**
     * Creates a template group which may be used as a prototype for further group instances.
     * @paramLabel _
     */
    static createGroupTemplate(param1: AudioToolbox.AUParameterNode[]): AudioToolbox.AUParameterGroup;
    /**
     * Initializes a group as a copied instance of a template group.
     * @paramLabel fromTemplate
     * @paramLabel identifier
     * @paramLabel name
     * @paramLabel addressOffset
     */
    static createGroup(fromTemplate: AudioToolbox.AUParameterGroup, identifier: Swift.String, name: Swift.String, addressOffset: Swift.UInt64): AudioToolbox.AUParameterGroup;
    /**
     * Creates a parameter tree object.
     * @paramLabel withChildren
     */
    static createTree(withChildren: AudioToolbox.AUParameterNode[]): AudioToolbox.AUParameterTree;
}