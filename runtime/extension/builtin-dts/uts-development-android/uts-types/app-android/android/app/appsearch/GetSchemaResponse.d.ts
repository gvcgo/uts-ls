import Builder from '../../../android/app/appsearch/GetSchemaResponse/Builder';
import Set from '../../../java/util/Set';
import Class from '../../../java/lang/Class';
export default class GetSchemaResponse {
    public static class: Class<GetSchemaResponse>;
    static Builder: typeof Builder;
    public constructor();
    public getVersion(): number;
    public getSchemas(): Set<any>;
}
