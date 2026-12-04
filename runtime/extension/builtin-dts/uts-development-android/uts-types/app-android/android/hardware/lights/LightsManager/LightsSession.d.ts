import LightsRequest from '../../../../android/hardware/lights/LightsRequest';
import Class from '../../../../java/lang/Class';
import AutoCloseable from '../../../../java/lang/AutoCloseable';
export default class LightsSession implements AutoCloseable {
    public static class: Class<LightsSession>;
    public constructor();
    public requestLights(param0: LightsRequest): void;
    public close(): void;
}
