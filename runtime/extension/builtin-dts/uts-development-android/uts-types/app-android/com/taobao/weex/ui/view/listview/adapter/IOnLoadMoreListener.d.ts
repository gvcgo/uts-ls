import Class from '../../../../../../../java/lang/Class';
export default interface IOnLoadMoreListener {
    onBeforeScroll(param0: number, param1: number): void;
    onLoadMore(param0: number): void;
    notifyAppearStateChange(param0: number, param1: number, param2: number, param3: number): void;
}
