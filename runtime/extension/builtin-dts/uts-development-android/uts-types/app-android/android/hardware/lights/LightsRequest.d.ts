import List from '../../../java/util/List';
import Builder from '../../../android/hardware/lights/LightsRequest/Builder';
import Map from '../../../java/util/Map';
import Class from '../../../java/lang/Class';
export default class LightsRequest {
    public static class: Class<LightsRequest>;
    static Builder: typeof Builder;
    public getLights(): List<any>;
    public getLightsAndStates(): Map<any, any>;
    public getLightStates(): List<any>;
}
