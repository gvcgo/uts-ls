import PatternMatcher from '../../../../android/os/PatternMatcher';
import MacAddress from '../../../../android/net/MacAddress';
import WifiNetworkSpecifier from '../../../../android/net/wifi/WifiNetworkSpecifier';
import WifiEnterpriseConfig from '../../../../android/net/wifi/WifiEnterpriseConfig';
import Class from '../../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public setIsEnhancedOpen(param0: boolean): Builder;
    public setWpa2EnterpriseConfig(param0: WifiEnterpriseConfig): Builder;
    public setWpa3EnterpriseStandardModeConfig(param0: WifiEnterpriseConfig): Builder;
    public setWpa2Passphrase(param0: string): Builder;
    public setWpa3EnterpriseConfig(param0: WifiEnterpriseConfig): Builder;
    public build(): WifiNetworkSpecifier;
    public setSsidPattern(param0: PatternMatcher): Builder;
    public setBssidPattern(param0: MacAddress, param1: MacAddress): Builder;
    public setIsHiddenSsid(param0: boolean): Builder;
    public setBand(param0: number): Builder;
    public setWpa3Passphrase(param0: string): Builder;
    public setSsid(param0: string): Builder;
    public setBssid(param0: MacAddress): Builder;
    public setWpa3Enterprise192BitModeConfig(param0: WifiEnterpriseConfig): Builder;
}
