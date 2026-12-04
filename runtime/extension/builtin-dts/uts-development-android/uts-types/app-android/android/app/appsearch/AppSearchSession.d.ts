import Executor from '../../../java/util/concurrent/Executor';
import SearchResults from '../../../android/app/appsearch/SearchResults';
import ReportUsageRequest from '../../../android/app/appsearch/ReportUsageRequest';
import RemoveByDocumentIdRequest from '../../../android/app/appsearch/RemoveByDocumentIdRequest';
import GetByDocumentIdRequest from '../../../android/app/appsearch/GetByDocumentIdRequest';
import Consumer from '../../../java/util/function/Consumer';
import BatchResultCallback from '../../../android/app/appsearch/BatchResultCallback';
import Closeable from '../../../java/io/Closeable';
import SetSchemaRequest from '../../../android/app/appsearch/SetSchemaRequest';
import Class from '../../../java/lang/Class';
import PutDocumentsRequest from '../../../android/app/appsearch/PutDocumentsRequest';
import SearchSpec from '../../../android/app/appsearch/SearchSpec';
export default class AppSearchSession implements Closeable {
    public static class: Class<AppSearchSession>;
    public reportUsage(param0: ReportUsageRequest, param1: Executor, param2: Consumer<any>): void;
    public remove(param0: string, param1: SearchSpec, param2: Executor, param3: Consumer<any>): void;
    public getStorageInfo(param0: Executor, param1: Consumer<any>): void;
    public getNamespaces(param0: Executor, param1: Consumer<any>): void;
    public put(param0: PutDocumentsRequest, param1: Executor, param2: BatchResultCallback<any, any>): void;
    public remove(param0: RemoveByDocumentIdRequest, param1: Executor, param2: BatchResultCallback<any, any>): void;
    public close(): void;
    public getSchema(param0: Executor, param1: Consumer<any>): void;
    public getByDocumentId(param0: GetByDocumentIdRequest, param1: Executor, param2: BatchResultCallback<any, any>): void;
    public search(param0: string, param1: SearchSpec): SearchResults;
    public setSchema(param0: SetSchemaRequest, param1: Executor, param2: Executor, param3: Consumer<any>): void;
}
