import * as ObjectiveC from 'ObjectiveC';
import * as CoreMIDI from 'CoreMIDI';

/**
 * An object that connects a session to a host.
 */
export class MIDINetworkConnection extends ObjectiveC.NSObject{
    /**
     * Creates a connection to the specified host.
     * @paramLabel host
     */
    constructor(host: CoreMIDI.MIDINetworkHost);
    /**
     * The host connection.
     */
    host: CoreMIDI.MIDINetworkHost
    /**
     * Creates a connection to the specified host.
     */
    constructor();
}