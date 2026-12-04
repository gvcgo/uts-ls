import Context from '../../../android/content/Context';
import MediaController2 from '../../../android/media/MediaController2';
import Bundle from '../../../android/os/Bundle';
import Executor from '../../../java/util/concurrent/Executor';
import Session2Token from '../../../android/media/Session2Token';
import Class from '../../../java/lang/Class';
import ControllerCallback from '../../../android/media/MediaController2/ControllerCallback';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: Context, param1: Session2Token);
    public setConnectionHints(param0: Bundle): Builder;
    public setControllerCallback(param0: Executor, param1: ControllerCallback): Builder;
    public build(): MediaController2;
}
