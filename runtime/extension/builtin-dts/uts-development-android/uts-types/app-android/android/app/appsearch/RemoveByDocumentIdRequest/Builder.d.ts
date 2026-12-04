import Collection from '../../../../java/util/Collection';
import Class from '../../../../java/lang/Class';
import RemoveByDocumentIdRequest from '../../../../android/app/appsearch/RemoveByDocumentIdRequest';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: string);
    public addIds(param0: string[]): Builder;
    public addIds(param0: Collection<any>): Builder;
    public build(): RemoveByDocumentIdRequest;
}
