import WifiAwareSession from '../../../../android/net/wifi/aware/WifiAwareSession';
import Class from '../../../../java/lang/Class';
export default class AttachCallback {
    public static class: Class<AttachCallback>;
    public constructor();
    public onAttached(param0: WifiAwareSession): void;
    public onAttachFailed(): void;
}
