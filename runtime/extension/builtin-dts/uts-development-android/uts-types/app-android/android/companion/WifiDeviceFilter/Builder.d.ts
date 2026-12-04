import MacAddress from '../../../android/net/MacAddress';
import Class from '../../../java/lang/Class';
import Pattern from '../../../java/util/regex/Pattern';
import WifiDeviceFilter from '../../../android/companion/WifiDeviceFilter';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public setNamePattern(param0: Pattern): Builder;
    public build(): WifiDeviceFilter;
    public setBssidMask(param0: MacAddress): Builder;
    public setBssid(param0: MacAddress): Builder;
}
