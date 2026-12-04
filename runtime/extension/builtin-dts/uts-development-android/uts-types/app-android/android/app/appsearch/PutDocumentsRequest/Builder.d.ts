import Collection from '../../../../java/util/Collection';
import Class from '../../../../java/lang/Class';
import GenericDocument from '../../../../android/app/appsearch/GenericDocument';
import PutDocumentsRequest from '../../../../android/app/appsearch/PutDocumentsRequest';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public addGenericDocuments(param0: Collection<any>): Builder;
    public build(): PutDocumentsRequest;
    public addGenericDocuments(param0: GenericDocument[]): Builder;
}
