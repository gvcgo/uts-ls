import InetAddress from '../../../java/net/InetAddress';
import NetworkInterface from '../../../java/net/NetworkInterface';
import NetworkChannel from '../../../java/nio/channels/NetworkChannel';
import Class from '../../../java/lang/Class';
import MembershipKey from '../../../java/nio/channels/MembershipKey';
export default interface MulticastChannel extends NetworkChannel {
    join(param0: InetAddress, param1: NetworkInterface, param2: InetAddress): MembershipKey;
    close(): void;
    join(param0: InetAddress, param1: NetworkInterface): MembershipKey;
}
