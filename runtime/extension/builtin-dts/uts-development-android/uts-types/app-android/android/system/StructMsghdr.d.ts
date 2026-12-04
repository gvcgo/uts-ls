import SocketAddress from '../../java/net/SocketAddress';
import StructCmsghdr from '../../android/system/StructCmsghdr';
import Class from '../../java/lang/Class';
import ByteBuffer from '../../java/nio/ByteBuffer';
export default class StructMsghdr {
    public static class: Class<StructMsghdr>;
    public msg_flags: number;
    public msg_iov: ByteBuffer[];
    public msg_control: StructCmsghdr[];
    public msg_name: SocketAddress;
    public constructor(param0: SocketAddress, param1: ByteBuffer[], param2: StructCmsghdr[], param3: number);
}
