import Map from '../../../java/util/Map';
import Class from '../../../java/lang/Class';
import UUID from '../../../java/util/UUID';
export default class DrmInfo {
    public static class: Class<DrmInfo>;
    public getSupportedSchemes(): UUID[];
    public getPssh(): Map<any, any>;
}
