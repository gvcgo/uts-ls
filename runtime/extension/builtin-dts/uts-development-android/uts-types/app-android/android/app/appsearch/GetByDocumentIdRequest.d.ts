import Map from '../../../java/util/Map';
import Builder from '../../../android/app/appsearch/GetByDocumentIdRequest/Builder';
import Set from '../../../java/util/Set';
import Class from '../../../java/lang/Class';
export default class GetByDocumentIdRequest {
    public static class: Class<GetByDocumentIdRequest>;
    public static PROJECTION_SCHEMA_TYPE_WILDCARD: string;
    static Builder: typeof Builder;
    public constructor();
    public getProjections(): Map<any, any>;
    public getNamespace(): string;
    public getIds(): Set<any>;
}
