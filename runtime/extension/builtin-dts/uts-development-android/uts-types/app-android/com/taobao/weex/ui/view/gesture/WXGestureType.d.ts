import GestureInfo from '../../../../../../com/taobao/weex/ui/view/gesture/WXGestureType/GestureInfo';
import { HighLevelGesture } from '../../../../../../com/taobao/weex/ui/view/gesture/WXGestureType/HighLevelGesture';
import { LowLevelGesture } from '../../../../../../com/taobao/weex/ui/view/gesture/WXGestureType/LowLevelGesture';
import Class from '../../../../../../java/lang/Class';
export default interface WXGestureType {
    static GestureInfo: typeof GestureInfo;
    static HighLevelGesture: typeof HighLevelGesture;
    static LowLevelGesture: typeof LowLevelGesture;
}
