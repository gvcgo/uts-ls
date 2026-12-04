import InetAddress from '../../../../../java/net/InetAddress';
import Class from '../../../../../java/lang/Class';
export default interface HostNameResolver {
    resolve(param0: string): InetAddress;
}
