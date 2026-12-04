import List from '../../../java/util/List';
import Light from '../../../android/hardware/lights/Light';
import LightsSession from '../../../android/hardware/lights/LightsManager/LightsSession';
import LightState from '../../../android/hardware/lights/LightState';
import Class from '../../../java/lang/Class';
export default class LightsManager {
    public static class: Class<LightsManager>;
    static LightsSession: typeof LightsSession;
    public constructor();
    public getLightState(param0: Light): LightState;
    public openSession(): LightsSession;
    public getLights(): List<any>;
}
