import Builder from '../../../android/app/appsearch/StorageInfo/Builder';
import Class from '../../../java/lang/Class';
export default class StorageInfo {
    public static class: Class<StorageInfo>;
    static Builder: typeof Builder;
    public constructor();
    public getSizeBytes(): number;
    public getAliveDocumentsCount(): number;
    public getAliveNamespacesCount(): number;
}
