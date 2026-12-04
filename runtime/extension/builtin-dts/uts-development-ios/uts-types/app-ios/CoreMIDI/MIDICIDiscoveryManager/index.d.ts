import * as ObjectiveC from 'ObjectiveC';
import * as CoreMIDI from 'CoreMIDI';

/**
 * A singleton object that performs systemwide MIDI-CI discovery.
 */
export class MIDICIDiscoveryManager extends ObjectiveC.NSObject{
    /**
     * Returns the singleton discovery manager instance.
     */
    static sharedInstance(): CoreMIDI.MIDICIDiscoveryManager;
    /**
     * Discovers the available MIDI-CI nodes.
     * @paramLabel handler
     */
    discover(handler: (param0: (CoreMIDI.MIDICIDiscoveredNode[]))=> void): void;
    constructor();
}