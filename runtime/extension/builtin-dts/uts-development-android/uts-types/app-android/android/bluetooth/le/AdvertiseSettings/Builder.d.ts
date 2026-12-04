import Class from '../../../../java/lang/Class';
import AdvertiseSettings from '../../../../android/bluetooth/le/AdvertiseSettings';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public setAdvertiseMode(param0: number): Builder;
    public setConnectable(param0: boolean): Builder;
    public setTimeout(param0: number): Builder;
    public build(): AdvertiseSettings;
    public setTxPowerLevel(param0: number): Builder;
}
