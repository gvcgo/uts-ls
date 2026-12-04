import Builder from '../../../android/app/appsearch/RemoveByDocumentIdRequest/Builder';
import Set from '../../../java/util/Set';
import Class from '../../../java/lang/Class';
export default class RemoveByDocumentIdRequest {
    public static class: Class<RemoveByDocumentIdRequest>;
    static Builder: typeof Builder;
    public constructor();
    public getNamespace(): string;
    public getIds(): Set<any>;
}
