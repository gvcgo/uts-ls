import StorageInfo from '../../../../android/app/appsearch/StorageInfo';
import Class from '../../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public setAliveDocumentsCount(param0: number): Builder;
    public setAliveNamespacesCount(param0: number): Builder;
    public build(): StorageInfo;
    public setSizeBytes(param0: number): Builder;
}
