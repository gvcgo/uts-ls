import PeriodicAdvertisingParameters from '../../../../android/bluetooth/le/PeriodicAdvertisingParameters';
import Class from '../../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public setIncludeTxPower(param0: boolean): Builder;
    public setInterval(param0: number): Builder;
    public build(): PeriodicAdvertisingParameters;
}
