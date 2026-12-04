import Class from '../../../../../../java/lang/Class';
export default interface OnRefreshListener {
    static STATE_REFRESHING: number;
    onRefresh(param0: number): void;
}
