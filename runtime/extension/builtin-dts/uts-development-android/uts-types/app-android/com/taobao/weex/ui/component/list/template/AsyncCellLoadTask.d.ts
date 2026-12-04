import WXRecyclerTemplateList from '../../../../../../../com/taobao/weex/ui/component/list/template/WXRecyclerTemplateList';
import Void from '../../../../../../../java/lang/Void';
import AsyncTask from '../../../../../../../android/os/AsyncTask';
import WXCell from '../../../../../../../com/taobao/weex/ui/component/list/WXCell';
import Object from '../../../../../../../java/lang/Object';
import Class from '../../../../../../../java/lang/Class';
export default class AsyncCellLoadTask extends AsyncTask {
    public static class: Class<AsyncCellLoadTask>;
    public constructor(param0: string, param1: WXCell, param2: WXRecyclerTemplateList);
    public startTask(): void;
    protected doInBackground(param0: Void[]): Void;
    protected onPostExecute(param0: Void): void;
    protected doInBackground(param0: Object[]): Object;
    protected onPostExecute(param0: Object): void;
}
