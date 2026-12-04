import JSONObject from '../../../../../org/json/JSONObject';
import MotionEvent from '../../../../../android/view/MotionEvent';
import View from '../../../../../android/view/View';
import Canvas from '../../../../../android/graphics/Canvas';
import Class from '../../../../../java/lang/Class';
import ViewGroup from '../../../../../android/view/ViewGroup';
import OnRefreshListener from '../../../../../com/dcloud/android/v4/widget/IRefreshAble/OnRefreshListener';
export default interface IRefreshAble {
    static OnRefreshListener: typeof OnRefreshListener;
    endRefresh(): void;
    onInit(param0: ViewGroup, param1: View, param2: OnRefreshListener): void;
    onSelfTouchEvent(param0: MotionEvent): boolean;
    beginRefresh(): void;
    isRefreshing(): boolean;
    onSelfDraw(param0: Canvas): void;
    hasRefreshOperator(): boolean;
    setRefreshEnable(param0: boolean): void;
    onResize(param0: number, param1: number, param2: number): void;
    parseData(param0: JSONObject, param1: number, param2: number, param3: number): void;
    isRefreshEnable(): boolean;
}
