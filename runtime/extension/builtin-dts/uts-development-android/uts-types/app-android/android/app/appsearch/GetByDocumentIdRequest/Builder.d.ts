import Collection from '../../../../java/util/Collection';
import Class from '../../../../java/lang/Class';
import GetByDocumentIdRequest from '../../../../android/app/appsearch/GetByDocumentIdRequest';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: string);
    public build(): GetByDocumentIdRequest;
    public addIds(param0: string[]): Builder;
    public addIds(param0: Collection<any>): Builder;
    public addProjection(param0: string, param1: Collection<any>): Builder;
}
