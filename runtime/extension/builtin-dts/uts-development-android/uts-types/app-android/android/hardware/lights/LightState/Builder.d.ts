import LightState from '../../../../android/hardware/lights/LightState';
import Class from '../../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public setPlayerId(param0: number): Builder;
    public setColor(param0: number): Builder;
    public build(): LightState;
}
