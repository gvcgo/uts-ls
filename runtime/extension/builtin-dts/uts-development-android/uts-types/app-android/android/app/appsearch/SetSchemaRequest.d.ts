import Builder from '../../../android/app/appsearch/SetSchemaRequest/Builder';
import Map from '../../../java/util/Map';
import Set from '../../../java/util/Set';
import Class from '../../../java/lang/Class';
export default class SetSchemaRequest {
    public static class: Class<SetSchemaRequest>;
    static Builder: typeof Builder;
    public constructor();
    public getSchemasNotDisplayedBySystem(): Set<any>;
    public getSchemasVisibleToPackages(): Map<any, any>;
    public getVersion(): number;
    public isForceOverride(): boolean;
    public getSchemas(): Set<any>;
    public getMigrators(): Map<any, any>;
}
