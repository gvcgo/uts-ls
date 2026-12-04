import AppSearchResult from '../../../../android/app/appsearch/AppSearchResult';
import Class from '../../../../java/lang/Class';
export default class MigrationFailure {
    public static class: Class<MigrationFailure>;
    public constructor(param0: string, param1: string, param2: string, param3: AppSearchResult<any>);
    public toString(): string;
    public getDocumentId(): string;
    public getNamespace(): string;
    public getAppSearchResult(): AppSearchResult<any>;
    public getSchemaType(): string;
}
