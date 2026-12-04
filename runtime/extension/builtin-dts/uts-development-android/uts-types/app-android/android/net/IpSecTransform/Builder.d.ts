import InetAddress from '../../../java/net/InetAddress';
import Context from '../../../android/content/Context';
import IpSecAlgorithm from '../../../android/net/IpSecAlgorithm';
import Class from '../../../java/lang/Class';
import IpSecTransform from '../../../android/net/IpSecTransform';
import UdpEncapsulationSocket from '../../../android/net/IpSecManager/UdpEncapsulationSocket';
import SecurityParameterIndex from '../../../android/net/IpSecManager/SecurityParameterIndex';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: Context);
    public setIpv4Encapsulation(param0: UdpEncapsulationSocket, param1: number): Builder;
    public setAuthentication(param0: IpSecAlgorithm): Builder;
    public setAuthenticatedEncryption(param0: IpSecAlgorithm): Builder;
    public buildTransportModeTransform(param0: InetAddress, param1: SecurityParameterIndex): IpSecTransform;
    public setEncryption(param0: IpSecAlgorithm): Builder;
}
