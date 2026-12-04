import TaskInfo from '../../../../../com/taobao/weex/utils/tools/TaskInfo';
import Class from '../../../../../java/lang/Class';
export default class Info {
    public static class: Class<Info>;
    public taskInfo: TaskInfo;
    public taskId: number;
    public taskName: string;
    public instanceId: string;
    public platform: string;
    public constructor();
    public toString(): string;
}
