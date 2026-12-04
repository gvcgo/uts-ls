import InetAddress from '../../../../java/net/InetAddress';
import ApnSetting from '../../../../android/telephony/data/ApnSetting';
import Uri from '../../../../android/net/Uri';
import Class from '../../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public setApnName(param0: string): Builder;
    public setMmsProxyPort(param0: number): Builder;
    public setMmsProxyAddress(param0: string): Builder;
    public setUser(param0: string): Builder;
    public setProxyAddress(param0: InetAddress): Builder;
    public setPassword(param0: string): Builder;
    public setApnTypeBitmask(param0: number): Builder;
    public build(): ApnSetting;
    public setCarrierId(param0: number): Builder;
    public setMvnoType(param0: number): Builder;
    public setCarrierEnabled(param0: boolean): Builder;
    public setNetworkTypeBitmask(param0: number): Builder;
    public setAuthType(param0: number): Builder;
    public setMmsc(param0: Uri): Builder;
    public setOperatorNumeric(param0: string): Builder;
    public setEntryName(param0: string): Builder;
    public setMmsProxyAddress(param0: InetAddress): Builder;
    public setProtocol(param0: number): Builder;
    public setProxyAddress(param0: string): Builder;
    public setRoamingProtocol(param0: number): Builder;
    public setProxyPort(param0: number): Builder;
}
