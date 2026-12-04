import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreMIDI from 'CoreMIDI';

/**
 * An object that represents a pairing of a source and destination.
 */
export class MIDINetworkSession extends ObjectiveC.NSObject{
    static default(): CoreMIDI.MIDINetworkSession;
    /**
     * A Boolean value that determines whether the session is enabled.
     */
    isEnabled: Swift.Bool
    /**
     * The session’s UDP port.
     */
    networkPort: Swift.Int
    /**
     * The name with which this session advertises itself over Bonjour.
     */
    networkName: Swift.String
    /**
     * The name of this session’s entity.
     */
    localName: Swift.String
    /**
     * The policy that determines who can connect to this session.
     */
    connectionPolicy: CoreMIDI.MIDINetworkConnectionPolicy
    /**
     * Returns the array of network hosts.
     */
    contacts(): Swift.Set<CoreMIDI.MIDINetworkHost>;
    /**
     * Adds a host as a contact.
     * @paramLabel _
     */
    addContact(param1: CoreMIDI.MIDINetworkHost): Swift.Bool;
    /**
     * Removes a host as a contact.
     * @paramLabel _
     */
    removeContact(param1: CoreMIDI.MIDINetworkHost): Swift.Bool;
    /**
     * Returns the session’s set of MIDI network connections.
     */
    connections(): Swift.Set<CoreMIDI.MIDINetworkConnection>;
    /**
     * Adds a new connection to this session.
     * @paramLabel _
     */
    addConnection(param1: CoreMIDI.MIDINetworkConnection): Swift.Bool;
    /**
     * Removes a connection from this session.
     * @paramLabel _
     */
    removeConnection(param1: CoreMIDI.MIDINetworkConnection): Swift.Bool;
    /**
     * Returns the session’s source endpoint.
     */
    sourceEndpoint(): Swift.UInt32;
    /**
     * Returns the session’s destination endpoint.
     */
    destinationEndpoint(): Swift.UInt32;
    constructor();
}