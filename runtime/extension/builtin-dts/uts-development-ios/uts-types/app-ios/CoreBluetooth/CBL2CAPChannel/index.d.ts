import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as CoreBluetooth from 'CoreBluetooth';

/**
 * A live L2CAP connection to a remote device.
 */
export class CBL2CAPChannel extends ObjectiveC.NSObject{
    /**
     * The peer connected to the channel.
     */
    peer: CoreBluetooth.CBPeer
    /**
     * The stream used for reading data from the remote peer.
     */
    inputStream: Foundation.InputStream
    /**
     * The stream used for writing data to the peer.
     */
    outputStream: Foundation.OutputStream
    /**
     * The PSM of the channel.
     */
    psm: Swift.UInt16
    constructor();
}