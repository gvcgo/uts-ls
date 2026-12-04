import * as ObjectiveC from 'ObjectiveC';
import * as NetworkExtension from 'NetworkExtension';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An object you use to read and write packets to and from the tunnel’s virtual interface.
 */
export class NEPacketTunnelFlow extends ObjectiveC.NSObject{
    /**
     * Reads IP packets from the TUN interface.
     * @paramLabel completionHandler
     */
    readPackets(completionHandler: (param0: [Foundation.Data[], Foundation.NSNumber[]])=> void): void;
    /**
     * Reads IP packets from the TUN interface.
     */
    readPackets(): [Foundation.Data[], Foundation.NSNumber[]];
    /**
     * Writes IP packets to the TUN interface.
     * @paramLabel _
     * @paramLabel withProtocols
     */
    writePackets(param1: Foundation.Data[], withProtocols: Foundation.NSNumber[]): Swift.Bool;
    /**
     * Read multiple IP packets from the TUN interface.
     * @paramLabel completionHandler
     */
    readPacketObjects(completionHandler: (param0: (NetworkExtension.NEPacket[]))=> void): void;
    /**
     * Read multiple IP packets from the TUN interface.
     */
    readPacketObjects(): NetworkExtension.NEPacket[];
    /**
     * Write multiple IP packets to the TUN interface.
     * @paramLabel _
     */
    writePacketObjects(param1: NetworkExtension.NEPacket[]): Swift.Bool;
    constructor();
}