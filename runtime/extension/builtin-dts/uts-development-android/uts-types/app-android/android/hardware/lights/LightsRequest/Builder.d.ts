import Light from '../../../../android/hardware/lights/Light';
import LightsRequest from '../../../../android/hardware/lights/LightsRequest';
import LightState from '../../../../android/hardware/lights/LightState';
import Class from '../../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public addLight(param0: Light, param1: LightState): Builder;
    public build(): LightsRequest;
    public clearLight(param0: Light): Builder;
}
