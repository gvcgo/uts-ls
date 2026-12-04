import WifiInfo from '../../../../android/net/wifi/WifiInfo';
import Class from '../../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public setBssid(param0: string): Builder;
    public setRssi(param0: number): Builder;
    public setSsid(param0: number[]): Builder;
    public setNetworkId(param0: number): Builder;
    public setCurrentSecurityType(param0: number): Builder;
    public build(): WifiInfo;
}
