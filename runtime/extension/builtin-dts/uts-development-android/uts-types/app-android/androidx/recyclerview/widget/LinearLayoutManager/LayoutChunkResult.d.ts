import Class from '../../../../java/lang/Class';
export default class LayoutChunkResult {
    public static class: Class<LayoutChunkResult>;
    public mFinished: boolean;
    public mConsumed: number;
    public mIgnoreConsumed: boolean;
    public mFocusable: boolean;
    protected constructor();
    public resetInternal(): void;
}
