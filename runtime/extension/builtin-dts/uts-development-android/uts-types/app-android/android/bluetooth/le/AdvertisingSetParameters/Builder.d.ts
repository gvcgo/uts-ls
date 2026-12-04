import Class from '../../../../java/lang/Class';
import AdvertisingSetParameters from '../../../../android/bluetooth/le/AdvertisingSetParameters';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public setScannable(param0: boolean): Builder;
    public setIncludeTxPower(param0: boolean): Builder;
    public build(): AdvertisingSetParameters;
    public setInterval(param0: number): Builder;
    public setLegacyMode(param0: boolean): Builder;
    public setAnonymous(param0: boolean): Builder;
    public setSecondaryPhy(param0: number): Builder;
    public setConnectable(param0: boolean): Builder;
    public setPrimaryPhy(param0: number): Builder;
    public setTxPowerLevel(param0: number): Builder;
}
