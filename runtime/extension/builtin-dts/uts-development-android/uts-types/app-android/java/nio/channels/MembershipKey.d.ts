import InetAddress from '../../../java/net/InetAddress';
import NetworkInterface from '../../../java/net/NetworkInterface';
import Class from '../../../java/lang/Class';
import MulticastChannel from '../../../java/nio/channels/MulticastChannel';
export default class MembershipKey {
    public static class: Class<MembershipKey>;
    protected constructor();
    public isValid(): boolean;
    public drop(): void;
    public unblock(param0: InetAddress): MembershipKey;
    public channel(): MulticastChannel;
    public networkInterface(): NetworkInterface;
    public group(): InetAddress;
    public block(param0: InetAddress): MembershipKey;
    public sourceAddress(): InetAddress;
}
