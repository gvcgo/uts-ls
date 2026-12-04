import Class from '../../../java/lang/Class';
import TelephonyNetworkSpecifier from '../../../android/net/TelephonyNetworkSpecifier';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public build(): TelephonyNetworkSpecifier;
    public setSubscriptionId(param0: number): Builder;
}
